// src/App.jsx
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import CreateRoom from "./pages/createRoom";
import JoinRoom from "./pages/JoinRoom";
import Editor from "./pages/Editor";

function App() {
  return (
    <div style={{ padding: "1rem" }}>
      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/join" style={{ marginRight: "1rem" }}>
          <button>JOIN ROOM</button>
        </Link>
        <Link to="/create">
          <button>CREATE ROOM</button>
        </Link>
      </nav>

      <Routes>
        <Route path="/join" element={<JoinRoom />} />
        <Route path="/create" element={<CreateRoom />} />
        <Route path="/editor/:roomId" element={<Editor />} />
      </Routes>
    </div>
  );
}

export default App;
