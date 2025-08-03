import React, { useEffect, useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { javascript } from "@codemirror/lang-javascript";
import { useParams } from "react-router-dom";
import socket from "../socket";

function Editor() {
  const { roomId } = useParams();
  const [code, setCode] = useState("");

  useEffect(() => {
    if (!roomId) return;

    socket.emit("join-room", { roomId });

    const handleCodeUpdate = (incomingCode) => {
      setCode(incomingCode);
    };

    socket.on("code-update", handleCodeUpdate);

    return () => {
      socket.off("code-update", handleCodeUpdate);
    };
  }, [roomId]);

  const handleChange = (value) => {
    setCode(value);
    socket.emit("code-change", { roomId, code: value });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        height: "100vh",
        backgroundColor: "#1e1e1e",
        paddingTop: "2rem", // Only top padding
        paddingBottom: "2rem", // Only bottom padding
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1200px", // Or any desired fixed width
          height: "700px",
          backgroundColor: "#111",
          borderRadius: "10px",
          overflow: "hidden",
          padding: "1rem",
        }}
      >
        <CodeMirror
          value={code}
          height="100%"
          width="100%"
          theme="dark"
          extensions={[javascript()]}
          onChange={handleChange}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLine: false,
            autocompletion: true,
          }}
        />
      </div>
    </div>
  );
}

export default Editor;
