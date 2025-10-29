const path = require("node:path");
const fs = require("node:fs");
const dotenv = require("dotenv");
const { logger } = require("../utils/logger");
const baseEnvPath = path.resolve(process.cwd(), ".env");

if (fs.existsSync(baseEnvPath)) {
    dotenv.config({ path: baseEnvPath });
    logger.info("Loaded base .env file");
} else {
    logger.error("No .env file found and NODE_ENV not set");
}

const parseOrigins = (originsString) => {
    if (!originsString) return [];
    return originsString
        .split(",")
        .map((o) => o.trim())
        .filter(Boolean);
};

const config = {
    env: process.env.S_NODE_ENV || "dev",
    PORT: process.env.S_PORT || 5000,
    MONGO_URL: process.env.S_MONGO_URL,

    JWT: {
        ACCESS_SECRET: process.env.S_JWT_ACCESS_SECRET || "access_secret",
        REFRESH_SECRET: process.env.S_JWT_REFRESH_SECRET || "refresh_secret",
        EXPIRES_IN: process.env.S_JWT_EXPIRES_IN || "15m",
        REFRESH_EXPIRES_IN: process.env.S_JWT_REFRESH_EXPIRES_IN || "7d",
    },

    GOOGLE_CLIENT_ID: process.env.S_GOOGLE_CLIENT_ID,
    IMAGEKIT_PUBLIC_KEY: process.env.S_IMAGEKIT_PUBLIC_KEY,
    IMAGEKIT_PRIVATE_KEY: process.env.S_IMAGEKIT_PRIVATE_KEY,
    IMAGEKIT_URL_ENDPOINT: process.env.S_IMAGEKIT_URL_ENDPOINT,

    ALLOWED_ORIGINS: parseOrigins(process.env.S_CORS_ORIGINS),
    STACK: process.env.S_STACK === "true" || false,

    RBAC_ENABLED: process.env.S_RBAC_ENABLED === "true" || true,

    TEST: {
        IN_MEMORY_DB: process.env.S_NODE_ENV  === "test" || false,
    },
};

module.exports = config;
