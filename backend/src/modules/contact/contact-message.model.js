const mongoose = require("mongoose");

const { createSchema, createSubSchema } = require("../../database/schemas/base-schema");

const MODEL_NAME = "ContactMessage";

const metadataSchema = createSubSchema({
  ipAddress: { type: String, trim: true },
  userAgent: { type: String, trim: true },
  referrer: { type: String, trim: true },
});

const contactMessageSchema = createSchema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    company: { type: String, trim: true },
    message: { type: String, required: true, trim: true },
    source: { type: String, default: "portfolio", trim: true },
    status: {
      type: String,
      enum: ["new", "read", "replied", "archived"],
      default: "new",
    },
    metadata: metadataSchema,
  },
  {
    collection: "contact_messages",
  },
);

contactMessageSchema.index({ status: 1, createdAt: -1 });
contactMessageSchema.index({ email: 1, createdAt: -1 });
contactMessageSchema.index({ source: 1, createdAt: -1 });

const ContactMessage =
  mongoose.models[MODEL_NAME] || mongoose.model(MODEL_NAME, contactMessageSchema);

module.exports = {
  ContactMessage,
  contactMessageSchema,
};