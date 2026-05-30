const mongoose = require("mongoose");

const { createSchema, createSubSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "Profile";

const imageSchema = createSubSchema({
  src: { type: String, required: true, trim: true },
  alt: { type: String, required: true, trim: true },
  blurDataURL: { type: String, trim: true },
});

const socialLinkSchema = createSubSchema({
  platform: { type: String, required: true, trim: true },
  label: { type: String, required: true, trim: true },
  url: { type: String, required: true, trim: true },
  order: { type: Number, default: 0 },
});

const availabilitySchema = createSubSchema({
  status: {
    type: String,
    enum: ["available", "limited", "unavailable"],
    default: "available",
  },
  message: { type: String, trim: true },
});

const featuredMetricSchema = createSubSchema({
  label: { type: String, required: true, trim: true },
  value: { type: String, required: true, trim: true },
  suffix: { type: String, trim: true },
  order: { type: Number, default: 0 },
});

const profileSchema = createSchema(
  {
    name: { type: String, required: true, trim: true },
    headline: { type: String, required: true, trim: true },
    shortBio: { type: String, required: true, trim: true },
    longBio: { type: String, required: true, trim: true },
    location: { type: String, trim: true },
    timezone: { type: String, trim: true },
    avatar: imageSchema,
    socialLinks: { type: [socialLinkSchema], default: [] },
    availability: availabilitySchema,
    featuredMetrics: { type: [featuredMetricSchema], default: [] },
  },
  {
    collection: "profiles",
  },
);

profileSchema.index({ updatedAt: -1 });

const Profile = mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, profileSchema);

module.exports = {
  Profile,
  profileSchema,
};