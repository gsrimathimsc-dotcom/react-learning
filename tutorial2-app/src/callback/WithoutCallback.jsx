// WithoutCallback.jsx
import { useState } from "react";
import ToyButton from "./ToyButton";
import { useRenderCount } from "./useRenderCount";

function WithoutCallback() {
  const [count, setCount] = useState(0);          // unrelated state
  const [toys, setToys] = useState(["Teddy Bear"]);
  const parentRenderRef = useRenderCount();

  // ❌ NEW functions on every render
  function handleAddToy() {
    setToys((prev) => [...prev, "Toy " + (prev.length + 1)]);
  }

  function handleClear() {
    setToys([]);
  }

  return (
    <div style={{ border: "2px solid red", padding: "10px", flex: 1, minWidth: "280px" }}>
      <h3 style={{ color: "red" }}>❌ Without useCallback</h3>
      <p>Parent renders: <b ref={parentRenderRef}>0</b></p>

      <button onClick={() => setCount((c) => c + 1)}>Unrelated counter: {count}</button>

      <ToyButton label="➕ Add Toy" onClick={handleAddToy} color="red" />
      <ToyButton label="🗑 Clear" onClick={handleClear} color="red" />

      <p>Toys: {toys.join(", ") || "none"}</p>
    </div>
  );
}

export default WithoutCallback;