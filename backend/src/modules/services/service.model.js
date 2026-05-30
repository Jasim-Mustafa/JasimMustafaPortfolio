const mongoose = require("mongoose");

const { createSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "Service";

const serviceSchema = createSchema(
  {
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    deliverables: { type: [String], default: [] },
    idealFor: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  {
    collection: "services",
  },
);

serviceSchema.index({ order: 1 });
serviceSchema.index({ featured: 1, order: 1 });

const Service = mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, serviceSchema);

module.exports = {
  Service,
  serviceSchema,
};