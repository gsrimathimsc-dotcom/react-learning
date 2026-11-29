// WithCallback.jsx
import { useState, useCallback } from "react";
import ToyButton from "./ToyButton";
import { useRenderCount } from "./useRenderCount";

function WithCallback() {
  const [count, setCount] = useState(0);
  const [toys, setToys] = useState(["Teddy Bear"]);
  const parentRenderRef = useRenderCount();

  // ✅ The SAME function every render
  const handleAddToy = useCallback(() => {
    setToys((prev) => [...prev, "Toy " + (prev.length + 1)]);
  }, []); // empty, because the updater form (prev) means we don't need "toys" here

  const handleClear = useCallback(() => {
    setToys([]);
  }, []);

  return (
    <div
      style={{
        border: "2px solid green",
        padding: "10px",
        flex: 1,
        minWidth: "280px",
      }}
    >
      <h3 style={{ color: "green" }}>✅ With useCallback</h3>
      <p>
        Parent renders: <b ref={parentRenderRef}>0</b>
      </p>

      <button onClick={() => setCount((c) => c + 1)}>
        Unrelated counter: {count}
      </button>

      <ToyButton label="➕ Add Toy" onClick={handleAddToy} color="green" />
      <ToyButton label="🗑 Clear" onClick={handleClear} color="green" />

      <p>Toys: {toys.join(", ") || "none"}</p>
    </div>
  );
}

export default WithCallback;
