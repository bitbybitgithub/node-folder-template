// config/index.js
const { pool, postgresDB } = require("./database");
// const redis = require("./redis");
const logger = require("./logger");

module.exports = {
  pool,
  postgresDB,
  // redis,
  logger,
};
