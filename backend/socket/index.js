// === socket/index.js ===
module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("New client connected");

    socket.on("locationUpdate", (data) => {
      io.emit("driverLocation", data);
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected");
    });
  });
};