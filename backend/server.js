require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");
const { connectDB } = require("./config/db");
const messageRoutes = require("./routes/messageRoutes");
const registerSocketHandlers = require("./sockets/socketHandler");

const app = express();
const server = http.createServer(app);
const allowedOrigins = (process.env.CLIENT_ORIGIN || "http://localhost:5173").split(",");

const io = new Server(server, { cors: { origin: allowedOrigins } });
app.set("io", io);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
app.use("/api/messages", messageRoutes);
app.get("/", (req, res) => res.json({ status: "ok" }));

registerSocketHandlers(io);

const PORT = process.env.PORT || 5000;
(async () => {
  await connectDB();
  server.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));
})();