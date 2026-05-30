const { createApp } = require("./app");
const { connectDatabase } = require("./config/db");
const { env } = require("./config/env");
const { logger } = require("./config/logger");

let server;

async function shutdown(signal) {
  logger.info({ signal }, "Shutdown signal received");

  if (server) {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve();
      });
    });
  }

  process.exit(0);
}

async function bootstrap() {
  const app = createApp();

  try {
    await connectDatabase();
  } catch (error) {
    logger.warn({ err: error }, "MongoDB connection unavailable, starting in degraded mode");
  }

  server = app.listen(env.PORT, () => {
    logger.info({ port: env.PORT }, "HTTP server is listening");
  });
}

process.on("SIGINT", () => {
  shutdown("SIGINT").catch((error) => {
    logger.error({ err: error }, "Failed to shutdown cleanly");
    process.exit(1);
  });
});

process.on("SIGTERM", () => {
  shutdown("SIGTERM").catch((error) => {
    logger.error({ err: error }, "Failed to shutdown cleanly");
    process.exit(1);
  });
});

bootstrap().catch((error) => {
  logger.error({ err: error }, "Failed to start server");
  process.exit(1);
});