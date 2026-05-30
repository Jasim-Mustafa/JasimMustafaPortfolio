const mongoose = require("mongoose");

const { createSchema, createSubSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "Project";

const imageSchema = createSubSchema({
  src: { type: String, required: true, trim: true },
  alt: { type: String, required: true, trim: true },
});

const impactMetricSchema = createSubSchema({
  label: { type: String, required: true, trim: true },
  value: { type: String, required: true, trim: true },
  suffix: { type: String, trim: true },
  order: { type: Number, default: 0 },
});

const projectLinkSchema = createSubSchema({
  live: { type: String, trim: true },
  repository: { type: String, trim: true },
  caseStudy: { type: String, trim: true },
});

const projectSchema = createSchema(
  {
    slug: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    summary: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    impactMetrics: { type: [impactMetricSchema], default: [] },
    stack: { type: [String], default: [] },
    category: { type: String, required: true, trim: true },
    coverImage: imageSchema,
    gallery: { type: [imageSchema], default: [] },
    links: projectLinkSchema,
    featured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["draft", "published", "archived"],
      default: "published",
    },
    order: { type: Number, default: 0 },
  },
  {
    collection: "projects",
  },
);

projectSchema.index({ slug: 1 }, { unique: true });
projectSchema.index({ featured: 1, order: 1 });
projectSchema.index({ status: 1, order: 1 });
projectSchema.index({ category: 1, order: 1 });

const Project = mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, projectSchema);

module.exports = {
  Project,
  projectSchema,
};