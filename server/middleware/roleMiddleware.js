const { getAccessControl } = require("../rbac");
const { logger } = require("../utils/logger");


const authorize = (resource, action) => {
  return async (req, res, next) => {
    try {
      const ac = getAccessControl();
      const user = req.user;

      if (!user || !user.role || !user.role.name) {
        logger.warn("Unauthorized access attempt - no role found");
        return res.status(403).json({ message: "Access denied" });
      }

      const roleName = user.role.name.toLowerCase();

      const permission = ac.can(roleName)[`${action}Any`](resource);

      if (!permission.granted) {
        logger.warn(`Role "${roleName}" not allowed to ${action} ${resource}`);
        return res.status(403).json({ message: "Access denied" });
      }

      req.permission = permission;
      next();
    } catch (err) {
      logger.error("Error in roleMiddleware:", err);
      return res.status(500).json({ message: "Internal server error" });
    }
  };
};

module.exports = authorize;
