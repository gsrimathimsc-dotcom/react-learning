// RefVsState.jsx
import { useRef, useState } from "react";

function RefVsState() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);

  function addState() {
    setStateCount((prev) => prev + 1); // re-renders → the screen updates
  }

  function addRef() {
    refCount.current = refCount.current + 1; // NO re-render → the screen doesn't update
    console.log("ref value is now:", refCount.current);
  }

  function showRef() {
    alert("The ref value is: " + refCount.current);
  }

  return (
    <div style={{ display: "flex", gap: "15px", margin: "10px 0" }}>
      <div style={{ border: "2px solid #1976d2", padding: "10px", flex: 1 }}>
        <h4 style={{ color: "#1976d2" }}>useState</h4>
        <p>
          Count on screen: <b>{stateCount}</b>
        </p>
        <button onClick={addState}>+1 (state)</button>
        <p>
          <small>✅ The screen updates every click</small>
        </p>
      </div>

      <div style={{ border: "2px solid #e65100", padding: "10px", flex: 1 }}>
        <h4 style={{ color: "#e65100" }}>useRef</h4>
        <button onClick={addRef}>+1 (ref)</button>{" "}
        <button onClick={showRef}>Show ref value</button>
        <p>
          <small>
            ⚠ The value changes (see the console / alert), but nothing
            re-renders
          </small>
        </p>
      </div>
    </div>
  );
}

export default RefVsState;
