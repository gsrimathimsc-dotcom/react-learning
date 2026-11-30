import { useState, useMemo, memo } from "react";
import { useRenderCount } from "../callback/useRenderCount";

const FilterSummary = memo(function FilterSummary({ filters, color }) {
  const renderRef = useRenderCount();
  return (
    <div
      style={{ border: `2px solid ${color}`, padding: "8px", margin: "5px 0" }}
    >
      Category: <b>{filters.category}</b> | In stock only:{" "}
      <b>{filters.inStockOnly ? "Yes" : "No"}</b>
      <br />
      <small>
        Child renders: <b ref={renderRef}>0</b>
      </small>
    </div>
  );
});

function StableObject() {
  const [category, setCategory] = useState("Soft Toys");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [likes, setLikes] = useState(0);

  const filtersWithoutMemo = { category, inStockOnly };

  const filtersWithMemo = useMemo(() => {
    return { category, inStockOnly };
  }, [category, inStockOnly]);

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Soft Toys</option>
        <option>Vehicles</option>
        <option>Educational</option>
      </select>{" "}
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
        />{" "}
        In stock only
      </label>{" "}
      <button onClick={() => setLikes((l) => l + 1)}>❤️ Like ({likes})</button>
      <p style={{ color: "red", margin: "10px 0 0" }}>
        ❌ Object without useMemo:
      </p>
      <FilterSummary filters={filtersWithoutMemo} color="red" />
      <p style={{ color: "green", margin: "10px 0 0" }}>
        ✅ Object with useMemo:
      </p>
      <FilterSummary filters={filtersWithMemo} color="green" />
      <small>
        Click ❤️ Like: the red child re-renders, the green child does not.
      </small>
    </div>
  );
}

export default StableObject;
