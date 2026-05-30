const { env } = require("./env");

const corsOptions = {
  origin: env.CLIENT_ORIGIN.split(",").map((origin) => origin.trim()),
  credentials: true,
};

module.exports = {
  corsOptions,
};