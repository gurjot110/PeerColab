const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");
const http = require("http");
const { Server } = require("socket.io");
const Room = require("./models/Room"); // ✅ Import Room model

// Connect to MongoDB
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/room", require("./routes/roomRoutes"));

// Root route
app.get("/", (req, res) => {
  res.send("PeerColab Backend is running!");
});

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // User joins a room
  socket.on("join-room", async ({ roomId }) => {
    socket.join(roomId);
    console.log(`User ${socket.id} joined room ${roomId}`);

    try {
      const room = await Room.findOne({ roomId });

      if (room && room.code) {
        // Send existing code from MongoDB
        socket.emit("code-update", room.code);
      }
    } catch (err) {
      console.error("Error fetching room:", err.message);
    }
  });

  // Code change
  socket.on("code-change", async ({ roomId, code }) => {
    try {
      // Update code in DB
      await Room.findOneAndUpdate({ roomId }, { code });
    } catch (err) {
      console.error("Error saving code:", err.message);
    }

    // Send to others
    socket.to(roomId).emit("code-update", code);
  });

  // Disconnect
  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
