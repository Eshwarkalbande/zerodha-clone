const { before, after, test } = require("node:test");
const assert = require("node:assert/strict");

process.env.NODE_ENV = "test";
process.env.CORS_ORIGIN = "https://allowed.example";
process.env.JWT_SECRET = "test-secret-with-more-than-thirty-two-characters";

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { app } = require("../index");
const { OrdersModel } = require("../model/OrdersModel");
const { UserModel } = require("../model/UserModel");

let server;
let baseUrl;

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve()))
  );
  if (mongoose.connection.readyState !== 0) await mongoose.disconnect();
});

test("GET /health reports healthy", async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
});

test("CORS allows configured origins and omits headers for other origins", async () => {
  const allowed = await fetch(`${baseUrl}/health`, {
    headers: { Origin: "https://allowed.example" },
  });
  assert.equal(allowed.headers.get("access-control-allow-origin"), "https://allowed.example");
  assert.equal(allowed.headers.get("access-control-allow-credentials"), "true");

  const denied = await fetch(`${baseUrl}/health`, {
    headers: { Origin: "https://denied.example" },
  });
  assert.equal(denied.headers.get("access-control-allow-origin"), null);
});

test("AI chat validates message history before contacting Gemini", async () => {
  const response = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: [{ role: "user", text: " " }] }),
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /messages must contain/);
});

test("AI chat reports missing Gemini configuration", async () => {
  const originalApiKey = process.env.GEMINI_API_KEY;
  delete process.env.GEMINI_API_KEY;
  try {
    const response = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", text: "How do I use this demo?" }] }),
    });
    assert.equal(response.status, 503);
    assert.match((await response.json()).error, /not configured/);
  } finally {
    if (originalApiKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalApiKey;
  }
});

test("AI chat sends validated conversation to Gemini and returns its reply", async () => {
  const originalApiKey = process.env.GEMINI_API_KEY;
  const originalModel = process.env.GEMINI_MODEL;
  const originalFetch = global.fetch;
  process.env.GEMINI_API_KEY = "test-gemini-key";
  process.env.GEMINI_MODEL = "test-model";
  global.fetch = async (url, options) => {
    assert.equal(
      url,
      "https://generativelanguage.googleapis.com/v1beta/models/test-model:generateContent"
    );
    assert.equal(options.headers["x-goog-api-key"], "test-gemini-key");
    const body = JSON.parse(options.body);
    assert.deepEqual(body.contents, [
      { role: "user", parts: [{ text: "How do I use this demo?" }] },
    ]);
    return new Response(
      JSON.stringify({
        candidates: [{ content: { parts: [{ text: "Explore the sample pages." }] } }],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };

  try {
    const response = await originalFetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", text: "How do I use this demo?" }] }),
    });
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { reply: "Explore the sample pages." });
  } finally {
    global.fetch = originalFetch;
    if (originalApiKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalApiKey;
    if (originalModel === undefined) delete process.env.GEMINI_MODEL;
    else process.env.GEMINI_MODEL = originalModel;
  }
});

test("AI chat uses the current supported model when no model is configured", async () => {
  const originalApiKey = process.env.GEMINI_API_KEY;
  const originalModel = process.env.GEMINI_MODEL;
  const originalFetch = global.fetch;
  process.env.GEMINI_API_KEY = "test-gemini-key";
  delete process.env.GEMINI_MODEL;
  global.fetch = async (url) => {
    assert.equal(
      url,
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent"
    );
    return new Response(
      JSON.stringify({
        candidates: [{ content: { parts: [{ text: "Explore the sample pages." }] } }],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );
  };

  try {
    const response = await originalFetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: [{ role: "user", text: "How do I use this demo?" }] }),
    });
    assert.equal(response.status, 200);
  } finally {
    global.fetch = originalFetch;
    if (originalApiKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalApiKey;
    if (originalModel === undefined) delete process.env.GEMINI_MODEL;
    else process.env.GEMINI_MODEL = originalModel;
  }
});

test("AI chat rate limits repeated requests", async () => {
  const originalApiKey = process.env.GEMINI_API_KEY;
  const originalFetch = global.fetch;
  process.env.GEMINI_API_KEY = "test-gemini-key";
  global.fetch = async () =>
    new Response(
      JSON.stringify({
        candidates: [{ content: { parts: [{ text: "Demo response." }] } }],
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  try {
    let response;
    for (let requestNumber = 0; requestNumber < 11; requestNumber += 1) {
      response = await originalFetch(`${baseUrl}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [{ role: "user", text: "How do I use this demo?" }] }),
      });
    }
    assert.equal(response.status, 429);
    assert.match((await response.json()).error, /request limit/);
  } finally {
    global.fetch = originalFetch;
    if (originalApiKey === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = originalApiKey;
  }
});

test("order validation rejects invalid fields before database access", async () => {
  const invalidOrders = [
    { name: "", qty: 1, price: 10, mode: "BUY" },
    { name: "A".repeat(51), qty: 1, price: 10, mode: "BUY" },
    { name: "INFY", qty: 0, price: 10, mode: "BUY" },
    { name: "INFY", qty: 1000001, price: 10, mode: "BUY" },
    { name: "INFY", qty: 1, price: 0, mode: "BUY" },
    { name: "INFY", qty: 1, price: 10, mode: "HOLD" },
  ];

  for (const order of invalidOrders) {
    const response = await fetch(`${baseUrl}/newOrder`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
    });
    assert.equal(response.status, 400);
    assert.equal(typeof (await response.json()).error, "string");
  }
});

test("signup validation rejects malformed fields before database access", async () => {
  const invalidPayloads = [
    { name: "", email: "person@example.com", password: "password1" },
    { name: "N".repeat(101), email: "person@example.com", password: "password1" },
    { name: "Person", email: "not-an-email", password: "password1" },
    { name: "Person", email: "person@example.com", password: "short" },
    { name: "Person", email: "person@example.com", password: "x".repeat(73) },
    { name: "Person", email: "person@example.com", password: "é".repeat(37) },
  ];

  for (const payload of invalidPayloads) {
    const response = await fetch(`${baseUrl}/api/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    assert.equal(response.status, 400);
    assert.equal(typeof (await response.json()).error, "string");
  }
});

test("login rejects invalid credentials without disclosing which field was wrong", async () => {
  const originalFindOne = UserModel.findOne;
  UserModel.findOne = async () => null;
  try {
    const response = await fetch(`${baseUrl}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "person@example.com", password: "password123" }),
    });
    assert.equal(response.status, 401);
    assert.deepEqual(await response.json(), { error: "Email or password is incorrect." });
  } finally {
    UserModel.findOne = originalFindOne;
  }
});

test("login issues a JWT cookie and /api/me accepts its bearer token", async () => {
  const originalFindOne = UserModel.findOne;
  const originalFindById = UserModel.findById;
  const password = "correct-password-123";
  const user = {
    _id: { toString: () => "user-test-id" },
    name: "Test User",
    email: "test@example.com",
    passwordHash: await bcrypt.hash(password, 4),
  };
  UserModel.findOne = async () => user;
  UserModel.findById = () => ({ select: async () => user });

  try {
    const loginResponse = await fetch(`${baseUrl}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: " TEST@example.com ", password }),
    });
    assert.equal(loginResponse.status, 200);
    const session = await loginResponse.json();
    assert.equal(session.name, user.name);
    assert.equal(session.email, user.email);
    assert.equal(jwt.verify(session.token, process.env.JWT_SECRET).sub, "user-test-id");
    assert.match(loginResponse.headers.get("set-cookie"), /HttpOnly/i);

    const meResponse = await fetch(`${baseUrl}/api/me`, {
      headers: { Authorization: `Bearer ${session.token}` },
    });
    assert.equal(meResponse.status, 200);
    assert.deepEqual(await meResponse.json(), {
      id: "user-test-id",
      name: user.name,
      email: user.email,
    });
    const cookieHeader = loginResponse.headers.get("set-cookie").split(";")[0];
    const cookieMeResponse = await fetch(`${baseUrl}/api/me`, {
      headers: { Cookie: cookieHeader },
    });
    assert.equal(cookieMeResponse.status, 200);
  } finally {
    UserModel.findOne = originalFindOne;
    UserModel.findById = originalFindById;
  }
});

test("GET /api/me rejects missing and invalid credentials", async () => {
  const missing = await fetch(`${baseUrl}/api/me`);
  assert.equal(missing.status, 401);
  const invalid = await fetch(`${baseUrl}/api/me`, {
    headers: { Authorization: "Bearer invalid-token" },
  });
  assert.equal(invalid.status, 401);
});

test("logout clears the cross-port authentication cookie", async () => {
  const response = await fetch(`${baseUrl}/api/logout`, { method: "POST" });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  const cookie = response.headers.get("set-cookie");
  assert.match(cookie, /zerodha_auth=;/);
  assert.match(cookie, /(Expires=Thu, 01 Jan 1970|Max-Age=0)/i);
});

test("auth endpoints report missing JWT configuration", async () => {
  const originalSecret = process.env.JWT_SECRET;
  delete process.env.JWT_SECRET;
  try {
    const response = await fetch(`${baseUrl}/api/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "person@example.com", password: "password123" }),
    });
    assert.equal(response.status, 503);
    assert.match((await response.json()).error, /Authentication is not configured/);
  } finally {
    process.env.JWT_SECRET = originalSecret;
  }
});

test("malformed JSON receives a JSON 400 response", async () => {
  const response = await fetch(`${baseUrl}/newOrder`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{invalid",
  });
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: "Malformed JSON request body" });
});

test("order and signup success paths use a local MongoDB when configured", async (context) => {
  const mongoUrl = process.env.MONGO_URL || "";
  if (!/^mongodb(?:\+srv)?:\/\/(?:localhost|127\.0\.0\.1|\[::1\])(?::|\/)/i.test(mongoUrl)) {
    context.skip("No local MongoDB URL is configured");
    return;
  }

  try {
    await mongoose.connect(mongoUrl, { serverSelectionTimeoutMS: 3000 });
  } catch {
    context.skip("Local MongoDB is unavailable");
    return;
  }

  const suffix = `${Date.now()}-${process.pid}`;
  const email = `api-test-${suffix}@example.test`;
  let orderId;
  try {
    const signupResponse = await fetch(`${baseUrl}/api/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "API Test", email, password: "test-password-123" }),
    });
    assert.equal(signupResponse.status, 201);
    const createdUser = await signupResponse.json();
    assert.deepEqual(Object.keys(createdUser).sort(), ["email", "id", "name", "token"]);

    const orderResponse = await fetch(`${baseUrl}/newOrder`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "TEST", qty: 1, price: 10, mode: "BUY" }),
    });
    assert.equal(orderResponse.status, 201);
    const createdOrder = await orderResponse.json();
    orderId = createdOrder._id;
    assert.equal(createdOrder.mode, "BUY");
    assert.ok(createdOrder.createdAt);
  } finally {
    await UserModel.deleteOne({ email });
    if (orderId) await OrdersModel.deleteOne({ _id: orderId });
  }
});
