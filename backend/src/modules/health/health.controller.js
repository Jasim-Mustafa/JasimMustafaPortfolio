const { buildSuccessResponse } = require("../../shared/http/response");
const { getDatabaseStatus } = require("../../config/db");

function healthController(request, response) {
  response.json(
    buildSuccessResponse(
      {
        status: "ok",
        service: "agenticai-backend",
        database: getDatabaseStatus(),
      },
      request.id,
    ),
  );
}

function readinessController(request, response) {
  const databaseStatus = getDatabaseStatus();
  const isReady = databaseStatus === "connected";

  response.status(isReady ? 200 : 503).json(
    buildSuccessResponse(
      {
        status: isReady ? "ready" : "not_ready",
        database: databaseStatus,
      },
      request.id,
    ),
  );
}

module.exports = {
  healthController,
  readinessController,
};