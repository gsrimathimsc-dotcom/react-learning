// DrawingCanvas.jsx
import { useRef, useState } from "react";

function DrawingCanvas() {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false); // a ref, because it doesn't need to show on screen
  const [color, setColor] = useState("#1976d2");

  function getPosition(e) {
    const rect = canvasRef.current.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function startDrawing(e) {
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getPosition(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    isDrawing.current = true;
  }

  function draw(e) {
    if (!isDrawing.current) return;
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = getPosition(e);
    ctx.lineTo(x, y);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.stroke();
  }

  function stopDrawing() {
    isDrawing.current = false;
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
  }

  function downloadImage() {
    const link = document.createElement("a");
    link.download = "my-drawing.png";
    link.href = canvasRef.current.toDataURL(); // the canvas as an image
    link.click();
  }

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />{" "}
      <button onClick={clearCanvas}>Clear</button>{" "}
      <button onClick={downloadImage}>💾 Save as PNG</button>
      <br />
      <canvas
        ref={canvasRef}
        width={500}
        height={200}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        style={{
          border: "2px solid #999",
          marginTop: "10px",
          cursor: "crosshair",
          backgroundColor: "white",
        }}
      />
    </div>
  );
}

export default DrawingCanvas;
