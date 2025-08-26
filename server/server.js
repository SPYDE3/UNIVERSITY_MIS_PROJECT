// server.js
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const bodyParser = require("body-parser");
const cors = require("cors");

// Import DB initializer
const { initializeDatabase } = require("./config/database");

// Initialize Express
const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: [
      "http://172.18.0.2:30713", // frontend NodePort URL
      "http://localhost:5173"     // optional for local dev
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  },
});

// Middleware
app.use(cors({
  origin: [
    "http://172.18.0.2:30713",
    "http://localhost:5173"
  ],
  methods: ["GET","POST","PUT","DELETE"],
  credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/students", require("./routes/students"));
app.use("/api/courses", require("./routes/courses"));
app.use("/api/attendance", require("./routes/attendance"));

// Socket.io
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join-room", (room) => {
    socket.join(room);
  });

  socket.on("attendance-update", (data) => {
    io.to("attendance-room").emit("attendance-updated", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

// Root route
app.get("/", (req, res) => {
  res.send("✅ University MIS Backend is running!");
});

// Initialize DB + Start Server
const PORT = process.env.PORT || 5000;
initializeDatabase().then(() => {
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
