const express = require("express");
const http = require("http");
const socketIo = require("socket.io");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");

const adminAuthRoutes = require("./routes/adminAuthRoutes");
const employeeRoutes = require("./routes/employeeRoutes");
const employeeAuthRoutes = require("./routes/employeeAuthRoutes");

dotenv.config();

const app = express();
const server = http.createServer(app);

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";
const PORT = process.env.PORT || 5000;

const io = socketIo(server, {
  cors: {
    origin: CLIENT_URL,
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.use(
  cors({
    origin: CLIENT_URL,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

mongoose
  .connect(process.env.MONGO_URI, { autoIndex: true })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

app.use("/api/admin/auth", adminAuthRoutes);
app.use("/api/admin/employees", employeeRoutes);
app.use("/api/employee/auth", employeeAuthRoutes);

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.emit("message", "Welcome to the agent dashboard!");
  console.log("Sent welcome message to client");

  socket.on("client-message", (data) => {
    console.log("Message from client:", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

app.get("/api/status", (req, res) => {
  res.json({ message: "Agent is active" });
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});