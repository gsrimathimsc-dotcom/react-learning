import { useState, useMemo } from "react";
import { products, slowFilter } from "./products";

function WithMemo() {
  const [query, setQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(2000);
  const [dark, setDark] = useState(false);

  const result = useMemo(() => {
    return slowFilter(products, query, maxPrice);
  }, [query, maxPrice]);

  return (
    <div
      style={{
        border: "2px solid green",
        padding: "10px",
        flex: 1,
        minWidth: "280px",
        backgroundColor: dark ? "#333" : "#fff",
        color: dark ? "#fff" : "#000",
      }}
    >
      <h3 style={{ color: "green" }}>✅ With useMemo</h3>
      <button onClick={() => setDark((d) => !d)}>Toggle Theme</button>
      <br />
      <br />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search"
      />{" "}
      <select
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
      >
        <option value={500}>Under ₹500</option>
        <option value={1000}>Under ₹1000</option>
        <option value={2000}>All prices</option>
      </select>
      <p>Found: {result.count}</p>
      <ul>
        {result.items.map((p) => (
          <li key={p.id}>
            {p.name} - ₹{p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default WithMemo;
