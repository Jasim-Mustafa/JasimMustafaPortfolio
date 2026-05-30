const cors = require("cors");
const express = require("express");
const helmet = require("helmet");
const pinoHttp = require("pino-http");

const { corsOptions } = require("../config/cors");
const { logger } = require("../config/logger");
const { errorHandler } = require("../middleware/error-handler");
const { notFoundHandler } = require("../middleware/not-found");
const { requestContext } = require("../middleware/request-context");
const { loadRoutes } = require("./routes.loader");

function buildExpressApp(app) {
  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors(corsOptions));
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(requestContext);
  app.use(
    pinoHttp({
      logger,
      genReqId: (request) => request.id,
    }),
  );

  loadRoutes(app);

  app.use(notFoundHandler);
  app.use(errorHandler);
}

module.exports = {
  buildExpressApp,
};