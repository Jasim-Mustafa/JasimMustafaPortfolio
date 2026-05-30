function createRateLimit(_options = {}) {
  return function rateLimit(_request, _response, next) {
    next();
  };
}

module.exports = {
  createRateLimit,
};