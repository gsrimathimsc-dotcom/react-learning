import { useState, useEffect } from "react";

function EffectBasics() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("Srimathi");

  useEffect(() => {
    console.log("🔵 1. Runs after EVERY render");
  });

  useEffect(() => {
    console.log("🟢 2. Runs ONCE when the component appears");
  }, []);

  useEffect(() => {
    console.log("🟠 3. Runs when count changes:", count);
    document.title = `Cart (${count}) - Toy Store`;
  }, [count]);

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <p>Open the Console (F12) and watch the browser tab title.</p>
      <button onClick={() => setCount((c) => c + 1)}>
        🛒 Add to Cart ({count})
      </button>{" "}
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <p>
        Hello, {name}! You have {count} items.
      </p>
    </div>
  );
}

export default EffectBasics;
