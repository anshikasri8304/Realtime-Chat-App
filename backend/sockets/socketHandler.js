const onlineUsers = new Map();

const registerSocketHandlers = (io) => {
  io.on("connection", (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on("userOnline", (username) => {
      onlineUsers.set(socket.id, username);
      io.emit("onlineUsers", Array.from(new Set(onlineUsers.values())));
    });

    socket.on("typing", (username) => socket.broadcast.emit("userTyping", username));
    socket.on("stopTyping", (username) => socket.broadcast.emit("userStoppedTyping", username));

    socket.on("disconnect", () => {
      onlineUsers.delete(socket.id);
      io.emit("onlineUsers", Array.from(new Set(onlineUsers.values())));
    });
  });
};

module.exports = registerSocketHandlers;