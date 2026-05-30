const express = require("express");

const {
  healthController,
  readinessController,
} = require("./health.controller");

const healthRouter = express.Router();

healthRouter.get("/", healthController);
healthRouter.get("/ready", readinessController);

module.exports = {
  healthRouter,
};