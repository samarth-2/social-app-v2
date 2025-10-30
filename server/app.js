const express = require("express");
const cors = require("cors");
const config = require("./config/index.js");
const cookieParser = require("cookie-parser");
const errorHandler  = require("./middleware/errorHandler.js");
const authRoutes = require("./routes/authRoutes.js");
const chatRoutes = require("./routes/chatRoutes.js");
// import userRoutes from "./routes/userRoutes.js";
// import postRoutes from "./routes/postRoutes.js";
// import roleRoutes from "./routes/roleRoutes.js";



const app = express();

app.use(cors({
    origin: config.ALLOWED_ORIGINS,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
// app.use("/api/users", userRoutes);
// app.use("/api/posts", postRoutes);
// app.use("/api/roles", roleRoutes);

app.use(errorHandler);

module.exports = app;
