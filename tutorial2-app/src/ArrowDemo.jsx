import { useState } from "react";

const ArrowDemo = () => {
  const [message, setMessage] = useState("");

  const showMessage = () => {
    setMessage("Arrow function called!");
  };

  const add = (a, b) => a + b;

  const fruits = ["Apple", "Banana", "Mango"];

  return (
    <div>
      <h2>Arrow Function Demo</h2>

      <button onClick={showMessage}>Show Message</button>
      <p>{message}</p>

      <p>5 + 3 = {add(5, 3)}</p>

      <ul>
        {fruits.map((fruit) => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};

export default ArrowDemo;
