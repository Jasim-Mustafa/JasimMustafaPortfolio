const mongoose = require("mongoose");

const { createSchema, createSubSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "AiSession";

const memoryWindowSchema = createSubSchema({
  summary: { type: String, trim: true },
  maxMessages: { type: Number, default: 12 },
  lastMessageAt: { type: Date },
});

const metadataSchema = createSubSchema({
  entryPoint: { type: String, trim: true },
  userAgent: { type: String, trim: true },
  locale: { type: String, trim: true },
  currentWorkflow: { type: String, trim: true },
});

const aiSessionSchema = createSchema(
  {
    sessionId: { type: String, required: true, trim: true },
    clientFingerprint: { type: String, trim: true },
    mode: {
      type: String,
      enum: ["chat", "workflow", "demo"],
      default: "chat",
    },
    status: {
      type: String,
      enum: ["active", "completed", "expired", "failed"],
      default: "active",
    },
    contextSummary: { type: String, trim: true },
    memoryWindow: memoryWindowSchema,
    metadata: metadataSchema,
    startedAt: { type: Date, default: Date.now },
    endedAt: { type: Date },
  },
  {
    collection: "ai_sessions",
  },
);

aiSessionSchema.index({ sessionId: 1 }, { unique: true });
aiSessionSchema.index({ status: 1, updatedAt: -1 });
aiSessionSchema.index({ clientFingerprint: 1, createdAt: -1 });
aiSessionSchema.index({ mode: 1, createdAt: -1 });

const AiSession =
  mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, aiSessionSchema);

module.exports = {
  AiSession,
  aiSessionSchema,
};