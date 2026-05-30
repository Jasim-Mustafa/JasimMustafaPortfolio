const { logger } = require("../config/logger");
const { AppError } = require("../shared/errors/app-error");
const { buildErrorResponse } = require("../shared/http/response");

function errorHandler(error, request, response, _next) {
  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const code = error instanceof AppError ? error.code : "INTERNAL_SERVER_ERROR";
  const details = error instanceof AppError && error.details ? error.details : undefined;

  logger.error({ err: error, requestId: request.id }, "Unhandled request error");

  response.status(statusCode).json(
    buildErrorResponse(
      {
        code,
        message:
          statusCode >= 500 ? "An unexpected error occurred" : error.message,
        ...(details ? { details } : {}),
      },
      request.id,
    ),
  );
}

module.exports = {
  errorHandler,
};