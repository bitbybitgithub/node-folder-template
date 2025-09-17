// src/api/middlewares/error.middleware.js
const httpStatus = require("../../core/constants/httpStatus");
function errorHandler(err, req, res, next) {
  console.error(err);
  res
    .status(httpStatus.INTERNAL_SERVER_ERROR)
    .json({ error: err.message || "Internal Server Error" });
}

module.exports = errorHandler;
