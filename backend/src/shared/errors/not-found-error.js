const { AppError } = require("./app-error");

class NotFoundError extends AppError {
  constructor(message = "Resource not found") {
    super(404, "NOT_FOUND", message);
  }
}

module.exports = {
  NotFoundError,
};