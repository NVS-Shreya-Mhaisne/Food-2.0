import express from "express";
import { chatWithAi, analyzeFoodImage } from "../controllers/aiController.js";
import { createRateLimiter } from "../middleware/rateLimiter.js";

const aiRouter = express.Router();

const chatLimiter = createRateLimiter({
  windowMs: 60_000,
  max: 25,
  message: "Too many AI chat requests. Please wait a minute before trying again.",
});

const visionLimiter = createRateLimiter({
  windowMs: 60_000,
  max: 10,
  message: "Too many image analysis requests. Please wait a minute before trying again.",
});

aiRouter.post("/chat", chatLimiter, chatWithAi);
aiRouter.post("/analyze-image", visionLimiter, analyzeFoodImage);

export default aiRouter;
