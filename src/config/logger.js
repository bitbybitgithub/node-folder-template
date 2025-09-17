// config/logger.js
const { createLogger, format, transports } = require("winston");

const logger = createLogger({
  level: process.env.LOG_LEVEL || "info",
  format: format.combine(
    format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
    format.printf(
      ({ timestamp, level, message }) => `${timestamp} [${level}] : ${message}`
    )
  ),
  transports: [
    // Console with colors 🎨
    new transports.Console({
      format: format.combine(
        format.colorize({ all: true }), // Add colors only for console
        format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        format.printf(
          ({ timestamp, level, message }) =>
            `${timestamp} [${level}] : ${message}`
        )
      ),
    }),

    // File for errors only (no colors)
    new transports.File({ filename: "logs/error.log", level: "error" }),

    // File for all logs (no colors)
    new transports.File({ filename: "logs/combined.log" }),
  ],
});

module.exports = logger;
