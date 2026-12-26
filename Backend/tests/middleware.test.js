import test from "node:test";
import assert from "node:assert/strict";
import { AppError } from "../utils/AppError.js";
import { errorHandler } from "../middleware/errorHandler.js";
import { createRateLimiter } from "../middleware/rateLimiter.js";

function createMockRes() {
  const headers = {};
  return {
    statusCode: 200,
    body: null,
    headers,
    setHeader(name, value) {
      headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
}

test("createRateLimiter allows requests up to max and blocks afterwards", () => {
  const limiter = createRateLimiter({ windowMs: 10_000, max: 2, message: "Slow down" });
  const req = { ip: "127.0.0.1" };

  let nextCalls = 0;
  const next = () => {
    nextCalls += 1;
  };

  const res1 = createMockRes();
  limiter(req, res1, next);
  assert.equal(nextCalls, 1);
  assert.equal(res1.headers["X-RateLimit-Remaining"], "1");

  const res2 = createMockRes();
  limiter(req, res2, next);
  assert.equal(nextCalls, 2);
  assert.equal(res2.headers["X-RateLimit-Remaining"], "0");

  const res3 = createMockRes();
  limiter(req, res3, next);
  assert.equal(nextCalls, 2);
  assert.equal(res3.statusCode, 429);
  assert.deepEqual(res3.body, { success: false, message: "Slow down" });
});

test("errorHandler formats AppError and hides 500 details in production", () => {
  const req = { method: "POST", originalUrl: "/api/ai/chat" };

  const resApp = createMockRes();
  errorHandler(new AppError("Message is required", 400), req, resApp, () => {});
  assert.equal(resApp.statusCode, 400);
  assert.deepEqual(resApp.body, { success: false, message: "Message is required" });

  const prevEnv = process.env.NODE_ENV;
  process.env.NODE_ENV = "production";
  try {
    const resProd = createMockRes();
    errorHandler(new Error("Sensitive DB string"), req, resProd, () => {});
    assert.equal(resProd.statusCode, 500);
    assert.deepEqual(resProd.body, { success: false, message: "Internal Server Error" });
  } finally {
    process.env.NODE_ENV = prevEnv;
  }
});
