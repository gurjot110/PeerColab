const express = require("express");
const router = express.Router();
const Room = require("../models/Room");

// Create room
router.post("/create", async (req, res) => {
  const { roomId, password } = req.body;

  try {
    const existing = await Room.findOne({ roomId });
    if (existing)
      return res.status(400).json({ error: "Room ID already exists" });

    const newRoom = new Room({ roomId, password });
    await newRoom.save();
    res.status(201).json({ message: "Room created successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/verify", async (req, res) => {
  const { roomId, password } = req.body;
  const room = await Room.findOne({ roomId });
  if (!room) return res.status(404).json({ message: "Room not found" });

  const isMatch = await room.matchPassword(password);
  if (!isMatch) return res.status(401).json({ message: "Incorrect password" });

  return res.json({ message: "Access granted" });
});

// Join room
router.post("/join", async (req, res) => {
  const { roomId, password } = req.body;

  try {
    const room = await Room.findOne({ roomId });
    if (!room) return res.status(404).json({ error: "Room not found" });

    if (room.password !== password)
      return res.status(401).json({ error: "Incorrect password" });

    res.status(200).json({ message: "Access granted" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
