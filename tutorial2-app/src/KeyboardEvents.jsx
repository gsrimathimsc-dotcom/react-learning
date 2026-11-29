import { useState } from "react";

function KeyboardEvents() {
  const [text, setText] = useState("");
  const [lastKey, setLastKey] = useState("");
  const [toys, setToys] = useState(["Teddy Bear"]);

  function handleKeyDown(e) {
    setLastKey(e.key);

    if (e.key === "Enter" && text.trim() !== "") {
      setToys([...toys, text]);
      setText("");
    }

    if (e.key === "Escape") {
      setText("");
    }
  }

  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type a toy name and press Enter"
        style={{ padding: "6px", width: "260px" }}
      />

      <p>Last key pressed: <b>{lastKey}</b></p>
      <p>You are typing: {text}</p>
      <p>Characters: {text.length}</p>

      <ul>
        {toys.map((toy) => (
          <li key={toy}>{toy}</li>
        ))}
      </ul>
      <small>Enter = add · Esc = clear</small>
    </div>
  );
}

export default KeyboardEvents;
