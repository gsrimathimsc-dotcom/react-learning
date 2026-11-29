import { useState, useEffect, useEffectEvent } from "react";

function createConnection(roomId, onMessage) {
  let timer = null;
  return {
    connect() {
      timer = setInterval(() => {
        const replies = [
          "Is the Teddy Bear in stock?",
          "Any discount today?",
          "Delivery to Chennai?",
          "Thanks!",
        ];
        onMessage(replies[Math.floor(Math.random() * replies.length)]);
      }, 3000);
    },
    disconnect() {
      clearInterval(timer);
    },
    roomId,
  };
}

function ChatRoom({ roomId, theme }) {
  const [logs, setLogs] = useState([]);
  const [lastMessage, setLastMessage] = useState("");

  function addLog(text) {
    setLogs((prev) => [
      ...prev.slice(-5),
      `${new Date().toLocaleTimeString()} - ${text}`,
    ]);
  }

  const onMessageReceived = useEffectEvent((text) => {
    setLastMessage(
      `${theme === "dark" ? "🌙" : "☀️"} New message in ${roomId}: "${text}"`,
    );
  });

  useEffect(() => {
    const connection = createConnection(roomId, (text) =>
      onMessageReceived(text),
    );
    connection.connect();
    addLog(`🔌 Connected to "${roomId}"`);

    return () => {
      connection.disconnect();
      addLog(`❌ Disconnected from "${roomId}"`);
    };
  }, [roomId]);

  return (
    <div
      style={{
        border: "2px solid #6a1b9a",
        padding: "10px",
        backgroundColor: theme === "dark" ? "#333" : "#fff",
        color: theme === "dark" ? "#fff" : "#000",
      }}
    >
      <h4 style={{ marginTop: 0 }}>💬 Room: {roomId}</h4>
      <p style={{ minHeight: "20px" }}>
        {lastMessage || "Waiting for messages..."}
      </p>
      <ul style={{ fontSize: "13px" }}>
        {logs.map((log, i) => (
          <li key={i}>{log}</li>
        ))}
      </ul>
    </div>
  );
}

function ChatRoomDemo() {
  const [roomId, setRoomId] = useState("support");
  const [theme, setTheme] = useState("light");

  return (
    <div style={{ margin: "10px 0" }}>
      <select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
        <option value="support">Support</option>
        <option value="orders">Orders</option>
        <option value="offers">Offers</option>
      </select>{" "}
      <button
        onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
      >
        Toggle Theme ({theme})
      </button>
      <ChatRoom roomId={roomId} theme={theme} />
      <small>
        Changing the room reconnects. Toggling the theme does NOT reconnect, but
        new messages use the new theme.
      </small>
    </div>
  );
}

export default ChatRoomDemo;
