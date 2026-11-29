// CallbackWithEffect.jsx
import { useState, useCallback, useEffect, useRef } from "react";

const allProducts = [
  { id: 1, name: "Teddy Bear", category: "Soft Toys", price: 499 },
  { id: 2, name: "Bunny", category: "Soft Toys", price: 399 },
  { id: 3, name: "RC Car", category: "Vehicles", price: 1299 },
  { id: 4, name: "Toy Train", category: "Vehicles", price: 999 },
  { id: 5, name: "Puzzle", category: "Educational", price: 349 },
];

function CallbackWithEffect() {
  const [category, setCategory] = useState("Soft Toys");
  const [results, setResults] = useState([]);
  const [likes, setLikes] = useState(0); // unrelated state
  const effectRunsRef = useRef(0);
  const effectLabelRef = useRef(null);

  // The function changes ONLY when the category changes
  const fetchProducts = useCallback(() => {
    // Pretend this is an API call: GET /api/products?category=...
    return allProducts.filter((p) => p.category === category);
  }, [category]); // ✅ "category" is used inside, so it must be listed

  // The effect runs only when fetchProducts changes (that is, when the category changes)
  useEffect(() => {
    setResults(fetchProducts());
    effectRunsRef.current += 1;
    if (effectLabelRef.current)
      effectLabelRef.current.textContent = effectRunsRef.current;
  }, [fetchProducts]);

  return (
    <div
      style={{ border: "2px solid #1976d2", padding: "10px", margin: "10px 0" }}
    >
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Soft Toys</option>
        <option>Vehicles</option>
        <option>Educational</option>
      </select>{" "}
      <button onClick={() => setLikes((l) => l + 1)}>
        ❤️ Like page ({likes})
      </button>
      <p>
        🔄 "Fetch" effect ran: <b ref={effectLabelRef}>0</b> times
      </p>
      <ul>
        {results.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price}
          </li>
        ))}
      </ul>
      <small>
        Click ❤️ Like: the effect does NOT run. Change the category: the effect
        runs.
      </small>
    </div>
  );
}

export default CallbackWithEffect;
