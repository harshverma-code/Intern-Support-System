"use client";

import { useState, useRef, useEffect } from "react";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const bottomRef = useRef(null);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, message]);
    setMessage("");
  };

   useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const styles = {
    page: {
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontFamily: "Arial, sans-serif",
    },
    card: {
      width: "600px",
      background: "#111",
      borderRadius: "12px",
      padding: "20px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.6)",
    },
    title: {
      textAlign: "center",
      marginBottom: "15px",
    },
    chatBox: {
      height: "300px",
      overflowY: "auto",
      border: "1px solid #333",
      borderRadius: "8px",
      padding: "10px",
      marginBottom: "15px",
      background: "#1a1a1a",
    },
    message: {
      background: "#2c5364",
      padding: "8px 12px",
      borderRadius: "6px",
      marginBottom: "8px",
      maxWidth: "80%",
    },
    inputRow: {
      display: "flex",
      gap: "10px",
    },
    input: {
      flex: 1,
      padding: "10px",
      borderRadius: "6px",
      border: "none",
      outline: "none",
    },
    button: {
      padding: "10px 16px",
      borderRadius: "6px",
      border: "none",
      background: "#00c6ff",
      cursor: "pointer",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Intern Support Chat 💬</h2>

        <div style={styles.chatBox}>
          {messages.map((msg, index) => (
  <div
    key={index}
    style={{
      background: "#2b6cb0",
      color: "white",
      padding: "10px",
      borderRadius: "10px",
      marginBottom: "8px",
      maxWidth: "70%",
    }}
  >
    {msg}
  </div>
))}
<div ref={bottomRef} />


        </div>

        <div style={styles.inputRow}>
          <input
            value={message}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}

            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            style={styles.input}
          />
          <button onClick={sendMessage} style={styles.button}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
