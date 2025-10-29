const buildAccessControl = require("./buildAccessControl");
const { logger } = require("../utils/logger");

let acInstance = null;

const initAccessControl = async () => {
  acInstance = await buildAccessControl();
};

const getAccessControl = () => {
  if (!acInstance) {
    throw new Error("AccessControl has not been initialized yet.");
  }
  return acInstance;
};

const reloadAccessControl = async () => {
  logger.info("Reloading AccessControl from DB...");
  acInstance = await buildAccessControl();
  logger.info("AccessControl reloaded successfully.");
  return acInstance;
};

module.exports = {
  initAccessControl,
  getAccessControl,
  reloadAccessControl,
};
