const http = require("http");
const app = require("./app.js");
const { connectDB } = require("./config/db.js");
const config = require("./config/index.js");
const { logger } = require("./utils/logger.js");
const { initAccessControl } = require("./rbac/index.js");
const { initSocket } = require("./sockets/index.js");
const startServer = async () => {
  try {
    await connectDB();

    await initAccessControl();

    const server = http.createServer(app);

    initSocket(server);

    server.listen(config.PORT, () => {
      logger.info(`Server running on port ${config.PORT} in ${config.env} mode`);
    });
  } catch (err) {
    console.log(err);
    logger.error("Server startup failed", err);
    process.exit(1);
  }
};

startServer();
