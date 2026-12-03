const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/UserModel");

const router = express.Router();
const cookieName = "zerodha_auth";
const sessionDurationMs = 7 * 24 * 60 * 60 * 1000;

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  return typeof secret === "string" && secret.length >= 32 ? secret : null;
}

function cookieOptions() {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    maxAge: sessionDurationMs,
    path: "/",
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
  };
}

function getCookie(req, name) {
  const cookieHeader = req.headers.cookie;
  if (!cookieHeader) return "";

  const cookie = cookieHeader.split(";").find((part) => part.trim().startsWith(`${name}=`));
  if (!cookie) return "";
  try {
    return decodeURIComponent(cookie.trim().slice(name.length + 1));
  } catch {
    return "";
  }
}

function getRequestToken(req) {
  const authorization = req.get("authorization") || "";
  const bearerMatch = authorization.match(/^Bearer\s+(.+)$/i);
  return bearerMatch ? bearerMatch[1] : getCookie(req, cookieName);
}

function requireAuth(req, res, next) {
  const secret = getJwtSecret();
  if (!secret) {
    return res.status(503).json({ error: "Authentication is not configured on the server." });
  }

  const token = getRequestToken(req);
  if (!token) return res.status(401).json({ error: "Please sign in to continue." });

  try {
    req.auth = jwt.verify(token, secret, { algorithms: ["HS256"] });
    if (typeof req.auth.sub !== "string") {
      return res.status(401).json({ error: "Your session is invalid or has expired." });
    }
    return next();
  } catch {
    return res.status(401).json({ error: "Your session is invalid or has expired." });
  }
}

function validateCredentials(email, password) {
  const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || normalizedEmail.length > 254) {
    return { error: "A valid email is required." };
  }
  if (typeof password !== "string" || password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }
  if (Buffer.byteLength(password, "utf8") > 72) {
    return { error: "Password must not exceed 72 UTF-8 bytes." };
  }
  return { email: normalizedEmail };
}

function issueSession(user, res) {
  const secret = getJwtSecret();
  if (!secret) return null;

  const userId = user._id.toString();
  const token = jwt.sign({ sub: userId }, secret, { expiresIn: "7d" });
  res.cookie(cookieName, token, cookieOptions());
  res.set("Cache-Control", "no-store");
  return {
    id: userId,
    name: user.name,
    email: user.email,
    token,
  };
}

router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body || {};
  if (typeof name !== "string" || name.trim() === "" || name.trim().length > 100) {
    return res.status(400).json({ error: "Name must be between 1 and 100 characters." });
  }

  const credentials = validateCredentials(email, password);
  if (credentials.error) return res.status(400).json({ error: credentials.error });
  if (!getJwtSecret()) {
    return res.status(503).json({ error: "Authentication is not configured on the server." });
  }

  try {
    const existing = await UserModel.findOne({ email: credentials.email });
    if (existing) return res.status(409).json({ error: "Email already exists." });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await UserModel.create({
      name: name.trim(),
      email: credentials.email,
      passwordHash,
    });
    const session = issueSession(user, res);
    if (!session) {
      return res.status(503).json({ error: "Authentication is not configured on the server." });
    }
    return res.status(201).json(session);
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ error: "Email already exists." });
    console.error("Failed to create account:", error.name);
    return res.status(500).json({ error: "Signup could not be completed. Please try again." });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  const credentials = validateCredentials(email, password);
  if (credentials.error) return res.status(400).json({ error: credentials.error });
  if (!getJwtSecret()) {
    return res.status(503).json({ error: "Authentication is not configured on the server." });
  }

  try {
    const user = await UserModel.findOne({ email: credentials.email });
    const passwordMatches =
      user && typeof user.passwordHash === "string" && (await bcrypt.compare(password, user.passwordHash));
    if (!passwordMatches) {
      return res.status(401).json({ error: "Email or password is incorrect." });
    }

    const session = issueSession(user, res);
    if (!session) {
      return res.status(503).json({ error: "Authentication is not configured on the server." });
    }
    return res.json(session);
  } catch (error) {
    console.error("Login failed:", error.name);
    return res.status(500).json({ error: "Login could not be completed. Please try again." });
  }
});

router.get("/me", requireAuth, async (req, res) => {
  try {
    const user = await UserModel.findById(req.auth.sub).select("name email");
    if (!user) return res.status(401).json({ error: "Your account could not be found." });
    res.set("Cache-Control", "no-store");
    return res.json({ id: user._id.toString(), name: user.name, email: user.email });
  } catch (error) {
    console.error("Failed to load signed-in user:", error.name);
    return res.status(500).json({ error: "Could not load your account. Please try again." });
  }
});

router.post("/logout", (req, res) => {
  const clearOptions = cookieOptions();
  delete clearOptions.maxAge;
  res.clearCookie(cookieName, clearOptions);
  res.set("Cache-Control", "no-store");
  return res.json({ ok: true });
});

module.exports = { authRouter: router };