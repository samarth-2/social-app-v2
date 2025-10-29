const mongoose = require("mongoose");
const { logger } = require("../utils/logger.js");
const config = require("./index.js");

const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGO_URL);
    logger.info("Connected to MongoDB");
  } catch (err) {
    logger.error("Failed to connect to MongoDB", err);
    process.exit(1);
  }
};

module.exports = { connectDB };
