const mongoose = require("mongoose");

const { createSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "Skill";

const skillSchema = createSchema(
  {
    category: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    proficiency: {
      type: String,
      enum: ["beginner", "intermediate", "advanced", "expert"],
      required: true,
    },
    icon: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  {
    collection: "skills",
  },
);

skillSchema.index({ category: 1, order: 1 });
skillSchema.index({ featured: 1, order: 1 });
skillSchema.index({ category: 1, name: 1 }, { unique: true });

const Skill = mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, skillSchema);

module.exports = {
  Skill,
  skillSchema,
};