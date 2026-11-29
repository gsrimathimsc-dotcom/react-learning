import { useRef } from "react";

function FocusInput() {
  const inputRef = useRef(null);

  function handleFocus() {
    inputRef.current.focus();
  }

  function handleSelect() {
    inputRef.current.select();
  }

  function handleClear() {
    inputRef.current.value = "";
    inputRef.current.focus();
  }

  function handleStyle() {
    inputRef.current.style.border = "3px solid green";
    inputRef.current.style.backgroundColor = "#e8f5e9";
  }

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <input
        ref={inputRef}
        defaultValue="Teddy Bear"
        style={{ padding: "6px" }}
      />{" "}
      <button onClick={handleFocus}>Focus</button>{" "}
      <button onClick={handleSelect}>Select Text</button>{" "}
      <button onClick={handleClear}>Clear</button>{" "}
      <button onClick={handleStyle}>Change Style</button>
    </div>
  );
}

export default FocusInput;
