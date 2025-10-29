const { Server } = require("socket.io");
const config = require("../config/index.js");
const { logger } = require("../utils/logger.js");
const usersMap = new Map(); 
const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: config.ALLOWED_ORIGINS,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  

  io.on("connection", (socket) => {
    logger.info(` Socket connected: ${socket.id}`);

    socket.on("register_user", (userId) => {
      usersMap.set(userId, socket.id);
      logger.info(`Registered user: ${userId}`);
    });

    socket.on("send_message", (data) => {
      const { receiverId, message } = data;
      const receiverSocketId = usersMap.get(receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receive_message", data);
      }
    });

    socket.on("new_post", (post) => {
      io.emit("post_created", post);
    });

    socket.on("disconnect", () => {
      [...usersMap.entries()].forEach(([userId, id]) => {
        if (id === socket.id) usersMap.delete(userId);
      });
      logger.info(` Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};
module.exports = { initSocket ,usersMap};