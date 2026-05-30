function validateRequest(_schema) {
  return function validationMiddleware(_request, _response, next) {
    next();
  };
}

module.exports = {
  validateRequest,
};