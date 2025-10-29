const mongoose = require("mongoose");
const { Role } = require("../models/Role");
const { logger } = require("../utils/logger");
const config = require("../config");

const roles = [
  {
    name: "user",
    description: "Regular user with limited access",
    permissions: [
      "post:create:own",
      "post:read:any",
      "comment:create:own",
      "comment:read:any",
      "user:read:own",
    ],
  },
  {
    name: "admin",
    description: "Administrator with extended privileges",
    permissions: [
      "post:create:any",
      "post:update:any",
      "post:delete:any",
      "comment:delete:any",
      "user:read:any",
      "role:read:any",
    ],
  },
  {
    name: "superadmin",
    description: "Full access to all system features",
    permissions: [
      "post:create:any",
      "post:update:any",
      "post:delete:any",
      "user:update:any",
      "user:delete:any",
      "role:create:any",
      "role:update:any",
      "role:delete:any",
      "role:read:any",
    ],
  },
];

const seedRoles = async () => {
  try {
    await mongoose.connect(config.MONGO_URL);
    logger.info("Connected to MongoDB");

    await Role.deleteMany({});
    await Role.insertMany(roles);

    logger.info("✅ Roles seeded successfully");
    process.exit(0);
  } catch (err) {
    logger.error("❌ Error seeding roles:", err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    logger.info("Disconnected from MongoDB");
  }
};

seedRoles();
