const { AppError } = require("./app-error");

class ValidationError extends AppError {
  constructor(message, details = []) {
    super(400, "VALIDATION_ERROR", message);
    this.details = details;
  }
}

module.exports = {
  ValidationError,
};