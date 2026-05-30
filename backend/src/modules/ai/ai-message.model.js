const mongoose = require("mongoose");

const { createSchema, createSubSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "AiMessage";

const toolCallSchema = createSubSchema({
  toolName: { type: String, required: true, trim: true },
  status: {
    type: String,
    enum: ["queued", "running", "completed", "failed"],
    default: "completed",
  },
  inputSummary: { type: String, trim: true },
  outputSummary: { type: String, trim: true },
});

const tokenUsageSchema = createSubSchema({
  inputTokens: { type: Number, default: 0 },
  outputTokens: { type: Number, default: 0 },
  totalTokens: { type: Number, default: 0 },
});

const aiMessageSchema = createSchema(
  {
    sessionId: { type: String, required: true, trim: true },
    role: {
      type: String,
      enum: ["system", "user", "assistant", "tool"],
      required: true,
    },
    content: { type: String, required: true, trim: true },
    toolCalls: { type: [toolCallSchema], default: [] },
    tokenUsage: tokenUsageSchema,
    latencyMs: { type: Number, default: 0 },
    sequence: { type: Number, required: true },
  },
  {
    collection: "ai_messages",
  },
);

aiMessageSchema.index({ sessionId: 1, createdAt: 1 });
aiMessageSchema.index({ sessionId: 1, sequence: 1 }, { unique: true });
aiMessageSchema.index({ role: 1, createdAt: -1 });

const AiMessage =
  mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, aiMessageSchema);

module.exports = {
  AiMessage,
  aiMessageSchema,
};