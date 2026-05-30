const { randomUUID } = require("crypto");

function requestContext(request, response, next) {
  const headerValue = request.headers["x-request-id"];

  request.id = Array.isArray(headerValue)
    ? headerValue[0]
    : headerValue || randomUUID();
  response.setHeader("x-request-id", request.id);
  next();
}

module.exports = {
  requestContext,
};