const { AppError } = require("./app-error");

class ConflictError extends AppError {
  constructor(message = "Resource conflict") {
    super(409, "CONFLICT", message);
  }
}

module.exports = {
  ConflictError,
};