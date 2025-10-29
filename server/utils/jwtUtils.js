const jwt = require("jsonwebtoken");
const config = require("../config/index.js");

const generateAccessToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role.name ,username: user.username},
    config.JWT.ACCESS_SECRET,
    { expiresIn: "15m" }
  );
};

const generateRefreshToken = (user) => {
  return jwt.sign({ id: user._id }, config.JWT.REFRESH_SECRET, { expiresIn: "7d" });
};

const verifyAccessToken = (token) => jwt.verify(token, config.JWT.ACCESS_SECRET);
const verifyRefreshToken = (token) => jwt.verify(token, config.JWT.REFRESH_SECRET);

module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
};
