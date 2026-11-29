// Stopwatch.jsx
import { useRef, useState } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0); // shown on screen → state
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null); // the timer id is NOT shown → ref

  function start() {
    if (intervalRef.current !== null) return; // already running
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 10); // +10 ms
    }, 10);
  }

  function stop() {
    clearInterval(intervalRef.current); // the ref gives us the id to stop it
    intervalRef.current = null;
    setIsRunning(false);
  }

  function reset() {
    stop();
    setTime(0);
  }

  const seconds = Math.floor(time / 1000);
  const ms = Math.floor((time % 1000) / 10);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        margin: "10px 0",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontFamily: "monospace" }}>
        ⏱ {String(seconds).padStart(2, "0")}.{String(ms).padStart(2, "0")}s
      </h2>
      <button onClick={start} disabled={isRunning}>
        Start
      </button>{" "}
      <button onClick={stop} disabled={!isRunning}>
        Stop
      </button>{" "}
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Stopwatch;
