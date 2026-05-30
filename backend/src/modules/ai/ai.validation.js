const { ValidationError } = require("../../shared/errors/validation-error");
const {
  ensureOneOf,
  ensureRequiredFields,
  isNonEmptyString,
} = require("../../shared/validators/common.validators");

function validateCreateSessionPayload(payload = {}) {
  const mode = payload.mode || "chat";

  ensureOneOf(mode, ["chat", "workflow", "demo"], "mode");
}

function validateChatPayload(payload = {}) {
  ensureRequiredFields(payload, ["sessionId", "prompt"]);

  if (!isNonEmptyString(payload.prompt) || payload.prompt.trim().length < 2) {
    throw new ValidationError("Prompt must be at least 2 characters long", ["prompt"]);
  }
}

function validateSessionId(sessionId) {
  if (!isNonEmptyString(sessionId)) {
    throw new ValidationError("Valid sessionId is required", ["sessionId"]);
  }
}

module.exports = {
  validateCreateSessionPayload,
  validateChatPayload,
  validateSessionId,
};