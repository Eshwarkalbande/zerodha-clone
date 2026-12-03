require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const { HoldingsModel } = require("./model/HoldingsModel");

const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { authRouter } = require("./routes/auth");

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();
app.set("trust proxy", 1);
const chatRateWindows = new Map();
const chatRateWindowMs = 60 * 1000;
const chatRateLimit = 10;
let lastChatRateCleanup = Date.now();
const configuredOrigins = (process.env.CORS_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);
const allowAnyOrigin =
  configuredOrigins.length === 0 && process.env.NODE_ENV !== "production";

function isChatRateLimited(clientAddress) {
  const now = Date.now();
  if (now - lastChatRateCleanup >= chatRateWindowMs) {
    for (const [address, window] of chatRateWindows) {
      if (now - window.startedAt >= chatRateWindowMs) chatRateWindows.delete(address);
    }
    lastChatRateCleanup = now;
  }

  const currentWindow = chatRateWindows.get(clientAddress);
  if (!currentWindow || now - currentWindow.startedAt >= chatRateWindowMs) {
    if (chatRateWindows.size >= 5000) {
      chatRateWindows.delete(chatRateWindows.keys().next().value);
    }
    chatRateWindows.set(clientAddress, { startedAt: now, requestCount: 1 });
    return false;
  }
  if (currentWindow.requestCount >= chatRateLimit) return true;

  currentWindow.requestCount += 1;
  return false;
}

app.use(cors({
  credentials: true,
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    if (allowAnyOrigin || configuredOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, false);
  },
}));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Backend API is running" });
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
  } catch (error) {
    console.error("Failed to load holdings:", error);
    res.status(500).json({ error: "Failed to load holdings" });
  }
});

app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
  } catch (error) {
    console.error("Failed to load positions:", error);
    res.status(500).json({ error: "Failed to load positions" });
  }
});

app.post("/newOrder", async (req, res) => {
  const { name, qty, price, mode } = req.body || {};
  if (typeof name !== "string" || name.trim() === "" || name.trim().length > 50) {
    return res.status(400).json({ error: "name must be a non-empty string of at most 50 characters" });
  }
  if (!Number.isInteger(qty) || qty <= 0 || qty > 1000000) {
    return res.status(400).json({ error: "qty must be a positive integer no greater than 1000000" });
  }
  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: "price must be a positive number" });
  }
  if (mode !== "BUY" && mode !== "SELL") {
    return res.status(400).json({ error: "mode must be BUY or SELL" });
  }
  try {
    const newOrder = new OrdersModel({
      name: name.trim(),
      qty,
      price,
      mode,
    });

    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (error) {
    console.error("Failed to save order:", error);
    res.status(500).json({ error: "Failed to save order" });
  }
});

app.get("/allOrders", async (req, res) => {
  try {
    const orders = await OrdersModel.find({}).sort({ _id: -1 });
    res.json(orders);
  } catch (error) {
    console.error("Failed to load orders:", error);
    res.status(500).json({ error: "Failed to load orders" });
  }
});
app.use("/api", authRouter);

app.post("/api/chat", async (req, res) => {
  const messages = req.body?.messages;
  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 12 ||
    messages[messages.length - 1]?.role !== "user" ||
    messages.some(
      (message) =>
        !message ||
        (message.role !== "user" && message.role !== "model") ||
        typeof message.text !== "string" ||
        message.text.trim() === "" ||
        message.text.length > 2000
    )
  ) {
    return res.status(400).json({
      error: "messages must contain 1 to 12 valid user/model entries, ending with a user message",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Gemini chat is not configured on the server. Add GEMINI_API_KEY to backend/.env.",
    });
  }
  if (isChatRateLimited(req.ip)) {
    return res.status(429).json({ error: "Chat request limit reached. Please try again in a minute." });
  }

  const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 45000);

  try {
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "You are the support assistant for an educational investing-interface demo. Help with navigating this app, demo signup, sample data, and non-live features. Do not provide financial, investment, or trading advice, and never claim that a real order was placed. Never request passwords, API keys, or sensitive account information. Keep answers concise.",
            }],
          },
          contents: messages.map((message) => ({
            role: message.role,
            parts: [{ text: message.text.trim() }],
          })),
          generationConfig: {
            maxOutputTokens: 512,
          },
        }),
        signal: controller.signal,
      }
    );

    let result;
    try {
      result = await geminiResponse.json();
    } catch (error) {
      console.error("Gemini returned an unreadable response:", error.name);
      return res.status(502).json({ error: "Gemini returned an unreadable response. Please try again." });
    }

    if (!geminiResponse.ok) {
      console.error(`Gemini request failed with status ${geminiResponse.status}`);
      return res.status(502).json({ error: "Gemini could not answer right now. Please try again." });
    }

    const parts = result.candidates?.[0]?.content?.parts;
    const reply = Array.isArray(parts)
      ? parts.map((part) => (typeof part.text === "string" ? part.text : "")).join("").trim()
      : "";
    if (!reply) {
      console.error("Gemini response did not contain a text reply");
      return res.status(502).json({ error: "Gemini did not return a text reply. Please try again." });
    }

    return res.json({ reply });
  } catch (error) {
    if (error.name === "AbortError") {
      return res.status(504).json({ error: "Gemini took too long to respond. Please try again." });
    }
    console.error("Gemini request failed:", error.name);
    return res.status(502).json({ error: "Gemini is temporarily unavailable. Please try again." });
  } finally {
    clearTimeout(timeout);
  }
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Malformed JSON request body" });
  }
  return next(error);
});

async function startServer() {
  if (!uri) throw new Error("MONGO_URL must be set before starting the backend");
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  console.log("DB started!");
  return app.listen(PORT, () => {
    console.log(`App started on port ${PORT}`);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error("Database connection failed:", error.name);
    process.exitCode = 1;
  });
}

module.exports = { app, startServer };