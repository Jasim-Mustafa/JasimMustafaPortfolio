const express = require("express");

const {
  createAiSessionController,
  getAiSessionController,
  sendAiChatMessageController,
} = require("./ai.controller");

const aiRouter = express.Router();

aiRouter.post("/sessions", createAiSessionController);
aiRouter.get("/sessions/:sessionId", getAiSessionController);
aiRouter.post("/chat", sendAiChatMessageController);

module.exports = {
  aiRouter,
};