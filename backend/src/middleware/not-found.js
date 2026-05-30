const { NotFoundError } = require("../shared/errors/not-found-error");

function notFoundHandler(request, _response, next) {
  next(new NotFoundError(`Route ${request.originalUrl} was not found`));
}

module.exports = {
  notFoundHandler,
};