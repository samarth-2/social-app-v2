const formatMessage = (level, message) => {
  const timestamp = new Date().toISOString();
  return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
};

const stack = process.env.S_STACK === "true";

const logger = {
  info: (msg) => console.log(formatMessage("info", msg)),
  warn: (msg) => console.warn(formatMessage("warn", msg)),
  error: (msg, err = null) => {
    console.error(formatMessage("error", msg));
    if (err && stack) console.error(err.stack || err);
  },
  debug: (msg) => {
    if (stack) console.log(formatMessage("debug", msg));
  },
};

module.exports = { logger };
