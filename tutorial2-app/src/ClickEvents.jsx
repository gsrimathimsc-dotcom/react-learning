import { useState } from "react";

function ClickEvents() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  function handleClick() {
    setCount(count + 1);
  }

  function greet(name) {
    setMessage("Hello, " + name + "!");
  }

  function showButtonText(e) {
    setMessage("You clicked the button: " + e.target.textContent);
  }

  function handleDoubleClick() {
    setMessage("❤️ Double clicked! Added to wishlist");
  }

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <button onClick={handleClick}>Clicked {count} times</button>{" "}
      <button onClick={() => greet("Srimathi")}>Greet</button>{" "}
      <button onClick={showButtonText}>Show My Text</button>{" "}
      <button onDoubleClick={handleDoubleClick}>Double Click Me</button>
      <p>
        <b>Message:</b> {message}
      </p>
      <div
        onClick={() => setMessage("Parent box clicked")}
        style={{ backgroundColor: "#e3f2fd", padding: "15px" }}
      >
        Parent box{" "}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setMessage("Only the child button clicked");
          }}
        >
          Child Button
        </button>
      </div>
    </div>
  );
}

export default ClickEvents;
