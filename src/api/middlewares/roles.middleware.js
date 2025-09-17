const roles = require("../../core/constants/roles");
const httpStatus = require("../../core/constants/httpStatus");

function isAdmin(req, res, next) {
  if (req.user.role !== roles.ADMIN) {
    return res.status(httpStatus.FORBIDDEN).json({ error: "Access denied" });
  }
  next();
}

module.exports = { isAdmin };
