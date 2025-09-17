const jwt = require("jsonwebtoken");
const httpStatus = require("../../core/constants/httpStatus");
function authMiddleware(req, res, next) {
  const token = req.headers["authorization"]?.split(" ")[1];
  if (!token)
    return res.status(httpStatus.UNAUTHORIZED).json({ error: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(httpStatus.FORBIDDEN).json({ error: "Invalid token" });
  }
}

module.exports = authMiddleware;
