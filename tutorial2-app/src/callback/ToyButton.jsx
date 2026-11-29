// ToyButton.jsx
import { memo } from "react";
import { useRenderCount } from "./useRenderCount";

// memo() = "re-render only if my props change"
const ToyButton = memo(function ToyButton({ label, onClick, color }) {
  const renderRef = useRenderCount();

  return (
    <div
      style={{
        border: `2px solid ${color}`,
        borderRadius: "6px",
        padding: "8px",
        margin: "5px 0",
      }}
    >
      <button onClick={onClick}>{label}</button>{" "}
      <small>
        Child renders: <b ref={renderRef}>0</b>
      </small>
    </div>
  );
});

export default ToyButton;
