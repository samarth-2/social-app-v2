const authService = require("../services/authService");
const config = require("../config");

const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: config.env === "prod",
    sameSite: "none",
    maxAge: 7 * 24 * 60 * 60 * 1000,
};

const authController = {
    async register(req, res) {
        try {
            const { name, email,username,password } = req.body;
            const { user, accessToken, refreshToken } =
                await authService.registerUser({ name, email,username, password });

            res
                .cookie("accessToken", accessToken, { ...COOKIE_OPTIONS, maxAge: 15 * 60 * 1000 })
                .cookie("refreshToken", refreshToken, COOKIE_OPTIONS)
                .status(201)
                .json({
                    message: "User registered successfully",
                    user,
                });
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    },

    async login(req, res) {
        try {
            const { email, password } = req.body;
            const { user, accessToken, refreshToken } =
                await authService.loginUser({ email, password });

            res
                .cookie("accessToken", accessToken, { ...COOKIE_OPTIONS, maxAge: 15 * 60 * 1000 })
                .cookie("refreshToken", refreshToken, COOKIE_OPTIONS)
                .status(200)
                .json({
                    message: "Login successful",
                    user,
                });
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    },

    async refresh(req, res) {
        try {
            const oldRefreshToken =
                req.cookies?.refreshToken || req.body.refreshToken;

            if (!oldRefreshToken)
                return res.status(401).json({ message: "Missing refresh token" });

            const { accessToken, user } = await authService.refreshToken(oldRefreshToken);

            res
                .cookie("accessToken", accessToken, {
                    ...COOKIE_OPTIONS,
                    maxAge: 15 * 60 * 1000,
                })
                .status(200)
                .json({
                    message: "Token refreshed",
                    user,
                });
        } catch (err) {
            res.status(401).json({ message: err.message });
        }
    },

    async logout(req, res) {
        res
            .clearCookie("accessToken", COOKIE_OPTIONS)
            .clearCookie("refreshToken", COOKIE_OPTIONS)
            .status(200)
            .json({ message: "Logged out successfully" });
    },
};

module.exports = authController;
