const AccessControl = require("accesscontrol");
const { Role } = require("../models/Role");
const { logger } = require("../utils/logger");

/**
 * Builds AccessControl instance dynamically from DB roles
 */
const buildAccessControl = async () => {
  try {
    const roles = await Role.find({});
    const grantsObject = {};

    roles.forEach((role) => {
      grantsObject[role.name] = {};

      role.permissions.forEach((perm) => {
        const [resource, action, possession = "any"] = perm.split(":");

        const key = `${action}:${possession}`;

        if (!grantsObject[role.name][resource]) {
          grantsObject[role.name][resource] = {};
        }

        grantsObject[role.name][resource][key] = ["*"];
      });
    });

    const ac = new AccessControl(grantsObject);
    logger.info("✅ AccessControl instance built successfully from DB");
    return ac;
  } catch (err) {
    logger.error("❌ Error building AccessControl:", err);
    throw err;
  }
};

module.exports = buildAccessControl;
