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
  const [likes, setLikes] = useState(0);
  const effectRunsRef = useRef(0);
  const effectLabelRef = useRef(null);

  const fetchProducts = useCallback(() => {
    return allProducts.filter((p) => p.category === category);
  }, [category]);

  useEffect(() => {
    let ignore = false;
    Promise.resolve(fetchProducts()).then((data) => {
      if (!ignore) setResults(data);
    });
    effectRunsRef.current += 1;
    if (effectLabelRef.current)
      effectLabelRef.current.textContent = effectRunsRef.current;
    return () => {
      ignore = true;
    };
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
