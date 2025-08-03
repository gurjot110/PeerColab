// src/pages/JoinRoom.jsx
import React, { useState } from "react";
import { TextField, Button, Typography, Container, Box } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function JoinRoom() {
  const [roomId, setRoomId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleJoin = async () => {
    try {
      await axios.post("http://localhost:5000/api/room/verify", {
        roomId,
        password,
      });
      alert("Joined room successfully!");
      navigate(`/editor/${roomId}`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to join room.");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5}>
        <Typography variant="h4" gutterBottom>
          Join a Room
        </Typography>
        <TextField
          label="Room ID"
          fullWidth
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
          margin="normal"
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          margin="normal"
        />
        <Box mt={2}>
          <Button variant="contained" onClick={handleJoin}>
            Join Room
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export default JoinRoom;
