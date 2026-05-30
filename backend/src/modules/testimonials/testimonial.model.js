const mongoose = require("mongoose");

const { createSchema, createSubSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "Testimonial";

const avatarSchema = createSubSchema({
  src: { type: String, trim: true },
  alt: { type: String, trim: true },
});

const testimonialSchema = createSchema(
  {
    author: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    company: { type: String, trim: true },
    quote: { type: String, required: true, trim: true },
    avatar: avatarSchema,
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  {
    collection: "testimonials",
  },
);

testimonialSchema.index({ featured: 1, order: 1 });
testimonialSchema.index({ order: 1 });

const Testimonial =
  mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, testimonialSchema);

module.exports = {
  Testimonial,
  testimonialSchema,
};