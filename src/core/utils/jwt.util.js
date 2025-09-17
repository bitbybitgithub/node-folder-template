const jwt = require("jsonwebtoken");

function generateToken(user) {
  const token = jwt.sign(
    { userId: user.id },
    process.env.ACCESS_TOKEN_SECRET_KEY,
    {
      expiresIn: "1h",
    }
  );
  return token;
}
function verifyToken(token) {
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET_KEY);
  } catch (err) {
    return null;
  }
}

module.exports = { generateToken, verifyToken };
