const { apiConstants } = require("../shared/constants/api.constants");
const { buildSuccessResponse } = require("../shared/http/response");
const { aiRouter } = require("../modules/ai/ai.routes");
const { healthRouter } = require("../modules/health/health.routes");

function loadRoutes(app) {
  app.get("/", (request, response) => {
    response.json(
      buildSuccessResponse(
        {
          service: "AgenticAI backend",
          version: apiConstants.API_VERSION,
        },
        request.id,
      ),
    );
  });

  app.use(`${apiConstants.API_PREFIX}/health`, healthRouter);
  app.use(`${apiConstants.API_PREFIX}/ai`, aiRouter);
}

module.exports = {
  loadRoutes,
};