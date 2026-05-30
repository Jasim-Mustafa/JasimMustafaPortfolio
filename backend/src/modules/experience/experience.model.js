const mongoose = require("mongoose");

const { createSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "Experience";

const experienceSchema = createSchema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    employmentType: {
      type: String,
      enum: ["full-time", "part-time", "contract", "freelance", "internship"],
      required: true,
    },
    location: { type: String, trim: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    summary: { type: String, required: true, trim: true },
    achievements: { type: [String], default: [] },
    stack: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  {
    collection: "experiences",
  },
);

experienceSchema.index({ order: 1 });
experienceSchema.index({ featured: 1, order: 1 });
experienceSchema.index({ startDate: -1 });

const Experience =
  mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, experienceSchema);

module.exports = {
  Experience,
  experienceSchema,
};