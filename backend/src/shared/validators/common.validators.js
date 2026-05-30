const { ValidationError } = require("../errors/validation-error");

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isEmail(value) {
  return isNonEmptyString(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

function ensureRequiredFields(payload, fields) {
  const missingFields = fields.filter((field) => !isNonEmptyString(payload?.[field]));

  if (missingFields.length > 0) {
    throw new ValidationError("Missing required fields", missingFields);
  }
}

function ensureOneOf(value, allowedValues, fieldName) {
  if (!allowedValues.includes(value)) {
    throw new ValidationError(`Invalid ${fieldName} value`, [fieldName]);
  }
}

module.exports = {
  isNonEmptyString,
  isEmail,
  ensureRequiredFields,
  ensureOneOf,
};