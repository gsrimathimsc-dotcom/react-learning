// ChatBox.jsx
import { useRef, useEffect, useState } from "react";

function ChatBox() {
  const [messages, setMessages] = useState([
    { id: 1, from: "shop", text: "Hi! How can I help you today? 🧸" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Scroll to the bottom whenever messages change
  useEffect(() => {
    bottomRef.current.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage(e) {
    e.preventDefault();
    if (input.trim() === "") return;

    const userMsg = { id: Date.now(), from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    inputRef.current.focus(); // keep typing without clicking the box

    // Fake reply after 1 second
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: "shop",
          text: "Thanks! We'll check that for you.",
        },
      ]);
    }, 1000);
  }

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px 0",
        width: "320px",
      }}
    >
      <div
        style={{
          height: "180px",
          overflowY: "auto",
          backgroundColor: "#f5f5f5",
          padding: "8px",
        }}
      >
        {messages.map((m) => (
          <div
            key={m.id}
            style={{
              textAlign: m.from === "user" ? "right" : "left",
              margin: "5px 0",
            }}
          >
            <span
              style={{
                display: "inline-block",
                padding: "6px 10px",
                borderRadius: "12px",
                backgroundColor: m.from === "user" ? "#1976d2" : "#e0e0e0",
                color: m.from === "user" ? "white" : "black",
              }}
            >
              {m.text}
            </span>
          </div>
        ))}
        <div ref={bottomRef} /> {/* an invisible marker at the end */}
      </div>

      <form onSubmit={sendMessage} style={{ marginTop: "8px" }}>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message"
          style={{ width: "220px" }}
        />{" "}
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default ChatBox;
