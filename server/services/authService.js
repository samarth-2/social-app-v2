const bcrypt = require("bcryptjs");
const {verifyAccessToken,generateAccessToken,generateRefreshToken,verifyRefreshToken} = require("../utils/jwtUtils");
const {User} = require("../models/User");
const {Token} = require("../models/Token");
const {Role }= require("../models/Role");
const { logger } = require("../utils/logger");

const authService = {
  async registerUser({ name, username, email, password }) {
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });
    if (existingUser) {
      throw new Error(
        existingUser.email === email
          ? "Email already registered"
          : "Username already taken"
      );
    }

    const hashedPassword =await bcrypt.hash(password, 10);
    const userRole = await Role.findOne({ name: "user" });
    if (!userRole) throw new Error("Default role not found");

    const user = await User.create({
      name,
      username,
      email,
      password: hashedPassword,
      role: userRole._id,
    });
    await user.populate("role","name ");
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    const filtered_user = {
      _id: user._id,
      name: user.name,
      username: user.username,
      role: user.role.name,
    };
    await Token.create({ user: user._id, token: refreshToken ,expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)});

    return { user:filtered_user, accessToken, refreshToken };
  },


  async loginUser({ identifier, password }) {
    const user = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }],
    }).populate("role");

    if (!user) throw new Error("Invalid credentials");

    const isMatch =await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Invalid credentials");

    const accessToken = generateAccessToken(user);
    const refreshToken =generateRefreshToken(user);

    await Token.findOneAndUpdate(
      { user: user._id },
      { token: refreshToken },
      { upsert: true }
    );
    const filtered_user = {
      _id: user._id,
      name: user.name,
      username: user.username,
      role: user.role.name,
    };
    return { user:filtered_user, accessToken, refreshToken };
    
  },


  async refreshToken(oldToken) {
    const storedToken = await Token.findOne({ token: oldToken });
    if (!storedToken) throw new Error("Invalid refresh token");

    const decoded = verifyRefreshToken(oldToken);
    const user = await User.findById(decoded.id).populate("role");
    if (!user) throw new Error("User not found");

    const newAccessToken = generateAccessToken(user);
    return { accessToken: newAccessToken, user };
  },
};

module.exports = authService;
