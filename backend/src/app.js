const express = require("express");

const { buildExpressApp } = require("./loaders/express.loader");

function createApp() {
	const app = express();

	buildExpressApp(app);

	return app;
}

module.exports = {
	createApp,
};
