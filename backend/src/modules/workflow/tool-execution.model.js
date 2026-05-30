const mongoose = require("mongoose");

const { createSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "ToolExecution";

const toolExecutionSchema = createSchema(
  {
    workflowRunId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WorkflowRun",
      required: true,
    },
    toolName: { type: String, required: true, trim: true },
    inputSummary: { type: String, trim: true },
    outputSummary: { type: String, trim: true },
    status: {
      type: String,
      enum: ["queued", "running", "completed", "failed"],
      default: "queued",
    },
    durationMs: { type: Number, default: 0 },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  {
    collection: "tool_executions",
  },
);

toolExecutionSchema.index({ workflowRunId: 1, createdAt: -1 });
toolExecutionSchema.index({ toolName: 1, createdAt: -1 });
toolExecutionSchema.index({ status: 1, createdAt: -1 });

const ToolExecution =
  mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, toolExecutionSchema);

module.exports = {
  ToolExecution,
  toolExecutionSchema,
};