const mongoose = require("mongoose");

const { createSchema, createSubSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "WorkflowRun";

const workflowStepSchema = createSubSchema({
  stepKey: { type: String, required: true, trim: true },
  label: { type: String, required: true, trim: true },
  status: {
    type: String,
    enum: ["queued", "running", "completed", "failed", "skipped"],
    default: "queued",
  },
  summary: { type: String, trim: true },
  startedAt: { type: Date },
  completedAt: { type: Date },
});

const workflowRunSchema = createSchema(
  {
    sessionId: { type: String, required: true, trim: true },
    workflowType: { type: String, required: true, trim: true },
    input: { type: mongoose.Schema.Types.Mixed, default: {} },
    steps: { type: [workflowStepSchema], default: [] },
    output: { type: mongoose.Schema.Types.Mixed, default: {} },
    status: {
      type: String,
      enum: ["queued", "running", "completed", "failed", "cancelled"],
      default: "queued",
    },
    durationMs: { type: Number, default: 0 },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date },
  },
  {
    collection: "workflow_runs",
  },
);

workflowRunSchema.index({ sessionId: 1, createdAt: -1 });
workflowRunSchema.index({ workflowType: 1, createdAt: -1 });
workflowRunSchema.index({ status: 1, createdAt: -1 });

const WorkflowRun =
  mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, workflowRunSchema);

module.exports = {
  WorkflowRun,
  workflowRunSchema,
};