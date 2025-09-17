function requestLogger(req, res, next) {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // Call next middleware or route handler
}

module.exports = requestLogger;
