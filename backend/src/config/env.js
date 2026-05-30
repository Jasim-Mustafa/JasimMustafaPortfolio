const dotenv = require("dotenv");

dotenv.config();

const VALID_NODE_ENVS = new Set(["development", "test", "production"]);
const VALID_LOG_LEVELS = new Set([
  "fatal",
  "error",
  "warn",
  "info",
  "debug",
  "trace",
  "silent",
]);

function required(name) {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function optional(name, fallback) {
  return process.env[name]?.trim() || fallback;
}

function parsePort(value) {
  const port = Number(value);

  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`Invalid PORT value: ${value}`);
  }

  return port;
}

function parseNodeEnv(value) {
  if (!VALID_NODE_ENVS.has(value)) {
    throw new Error(`Invalid NODE_ENV value: ${value}`);
  }

  return value;
}

function parseLogLevel(value) {
  if (!VALID_LOG_LEVELS.has(value)) {
    throw new Error(`Invalid LOG_LEVEL value: ${value}`);
  }

  return value;
}

function parseTimeout(value) {
  const timeout = Number(value);

  if (!Number.isInteger(timeout) || timeout < 1000) {
    throw new Error(`Invalid MONGODB_SERVER_SELECTION_TIMEOUT_MS value: ${value}`);
  }

  return timeout;
}

const env = {
  NODE_ENV: parseNodeEnv(optional("NODE_ENV", "development")),
  PORT: parsePort(optional("PORT", "4000")),
  CLIENT_ORIGIN: required("CLIENT_ORIGIN"),
  MONGODB_URI: required("MONGODB_URI"),
  LOG_LEVEL: parseLogLevel(optional("LOG_LEVEL", "info")),
  MONGODB_SERVER_SELECTION_TIMEOUT_MS: parseTimeout(
    optional("MONGODB_SERVER_SELECTION_TIMEOUT_MS", "5000"),
  ),
};

module.exports = {
  env,
};