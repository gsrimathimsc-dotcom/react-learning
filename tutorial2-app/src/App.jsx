import WithoutMemo from "./memo/WithoutMemo";
import WithMemo from "./memo/WithMemo";
import CartTotals from "./memo/CartTotals";
import StableObject from "./memo/StableObject";

function App() {
  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
        maxWidth: "850px",
        margin: "0 auto",
      }}
    >
      <h1>useMemo</h1>

      <h2>1 & 2. Expensive Calculation</h2>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <WithoutMemo />
        <WithMemo />
      </div>

      <h2>3. Cart Totals (derived values)</h2>
      <CartTotals />

      <h2>4. Stable Object for a memo Child</h2>
      <StableObject />
    </div>
  );
}

export default App;
