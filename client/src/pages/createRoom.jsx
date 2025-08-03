// src/pages/CreateRoom.jsx
import React, { useState } from "react";
import { TextField, Button, Typography, Container, Box } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function CreateRoom() {
  const [roomId, setRoomId] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleCreate = async () => {
    try {
      await axios.post("http://localhost:5000/api/room/create", {
        roomId,
        password,
      });
      alert("Room created successfully!");
      navigate(`/editor/${roomId}`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create room.");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box mt={5}>
        <Typography variant="h4" gutterBottom>
          Create a New Room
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
          <Button variant="contained" onClick={handleCreate}>
            Create Room
          </Button>
        </Box>
      </Box>
    </Container>
  );
}

export default CreateRoom;
