// MeasureBox.jsx
import { useRef, useState } from "react";

function MeasureBox() {
  const boxRef = useRef(null);
  const [size, setSize] = useState(null);
  const [text, setText] = useState("Teddy Bear");

  function measure() {
    const rect = boxRef.current.getBoundingClientRect(); // the real size on screen
    setSize({
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      top: Math.round(rect.top),
      left: Math.round(rect.left),
    });
  }

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <input value={text} onChange={(e) => setText(e.target.value)} />{" "}
      <button onClick={measure}>📏 Measure Box</button>
      <div
        ref={boxRef}
        style={{
          display: "inline-block",
          padding: "15px",
          marginTop: "10px",
          backgroundColor: "#e3f2fd",
          border: "2px dashed #1976d2",
          fontSize: "20px",
        }}
      >
        {text}
      </div>
      {size && (
        <p>
          Width: <b>{size.width}px</b> | Height: <b>{size.height}px</b> | Top:{" "}
          {size.top}px | Left: {size.left}px
        </p>
      )}
      <small>Type a longer name, then measure again.</small>
    </div>
  );
}

export default MeasureBox;
