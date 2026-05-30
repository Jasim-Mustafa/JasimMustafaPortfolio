function buildSuccessResponse(data, requestId) {
  return {
    success: true,
    data,
    meta: {
      requestId,
      timestamp: new Date().toISOString(),
    },
  };
}

function buildCreatedResponse(data, requestId) {
  return buildSuccessResponse(data, requestId);
}

function buildErrorResponse(error, requestId) {
  return {
    success: false,
    error,
    meta: {
      requestId,
      timestamp: new Date().toISOString(),
    },
  };
}

module.exports = {
  buildSuccessResponse,
  buildCreatedResponse,
  buildErrorResponse,
};