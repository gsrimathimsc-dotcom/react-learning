import { useState, useDeferredValue, memo } from "react";

const toyTypes = ["Teddy", "Car", "Train", "Puzzle", "Doll", "Ball"];
const allToys = Array.from(
  { length: 300 },
  (_, i) => `${toyTypes[i % 6]} ${i + 1}`,
);

function SlowItem({ text }) {
  const start = performance.now();
  while (performance.now() - start < 1) {}
  return <li>{text}</li>;
}

const SlowList = memo(function SlowList({ query }) {
  const items = allToys.filter((toy) =>
    toy.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <div>
      <p>Found: {items.length}</p>
      <ul
        style={{ height: "150px", overflowY: "auto", border: "1px solid #ddd" }}
      >
        {items.map((item) => (
          <SlowItem key={item} text={item} />
        ))}
      </ul>
    </div>
  );
});

function NormalSearch() {
  const [query, setQuery] = useState("");

  return (
    <div
      style={{
        border: "2px solid red",
        padding: "10px",
        flex: 1,
        minWidth: "260px",
      }}
    >
      <h3 style={{ color: "red" }}>❌ Without useDeferredValue</h3>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type fast..."
      />
      <SlowList query={query} />
    </div>
  );
}

function DeferredSearchBox() {
  const [query, setQuery] = useState("");
  const deferredQuery = useDeferredValue(query);
  const isStale = query !== deferredQuery;

  return (
    <div
      style={{
        border: "2px solid green",
        padding: "10px",
        flex: 1,
        minWidth: "260px",
      }}
    >
      <h3 style={{ color: "green" }}>✅ With useDeferredValue</h3>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Type fast..."
      />
      {isStale && <span style={{ color: "gray" }}> ⏳ updating...</span>}
      <div style={{ opacity: isStale ? 0.5 : 1, transition: "opacity 0.2s" }}>
        <SlowList query={deferredQuery} />
      </div>
    </div>
  );
}

function DeferredSearch() {
  return (
    <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
      <NormalSearch />
      <DeferredSearchBox />
    </div>
  );
}

export default DeferredSearch;
