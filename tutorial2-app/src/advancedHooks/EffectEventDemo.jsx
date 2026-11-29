import { useState, useEffect, useEffectEvent } from "react";

const products = ["Teddy Bear", "RC Car", "Puzzle Set"];

function LogBox({ title, color, logs }) {
  return (
    <div
      style={{
        border: `2px solid ${color}`,
        padding: "10px",
        flex: 1,
        minWidth: "260px",
      }}
    >
      <h4 style={{ color, marginTop: 0 }}>{title}</h4>
      <p>
        Logs sent: <b>{logs.length}</b>
      </p>
      <ul style={{ height: "120px", overflowY: "auto", fontSize: "13px" }}>
        {logs.map((log, i) => (
          <li key={i}>{log}</li>
        ))}
      </ul>
    </div>
  );
}

function NormalTracker({ productId, cartCount }) {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    setLogs((prev) => [...prev, `Visited ${productId} | cart: ${cartCount}`]);
  }, [productId, cartCount]);

  return <LogBox title="❌ Normal useEffect" color="red" logs={logs} />;
}

function EffectEventTracker({ productId, cartCount }) {
  const [logs, setLogs] = useState([]);

  const onVisit = useEffectEvent((visitedId) => {
    setLogs((prev) => [...prev, `Visited ${visitedId} | cart: ${cartCount}`]);
  });

  useEffect(() => {
    onVisit(productId);
  }, [productId]);

  return <LogBox title="✅ useEffectEvent" color="green" logs={logs} />;
}

function EffectEventDemo() {
  const [productId, setProductId] = useState(products[0]);
  const [cartCount, setCartCount] = useState(0);

  return (
    <div>
      <div style={{ marginBottom: "10px" }}>
        {products.map((p) => (
          <button
            key={p}
            onClick={() => setProductId(p)}
            style={{
              marginRight: "5px",
              fontWeight: productId === p ? "bold" : "normal",
            }}
          >
            {p}
          </button>
        ))}
        <button
          onClick={() => setCartCount((c) => c + 1)}
          style={{ marginLeft: "15px" }}
        >
          🛒 Add to Cart ({cartCount})
        </button>
      </div>

      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <NormalTracker productId={productId} cartCount={cartCount} />
        <EffectEventTracker productId={productId} cartCount={cartCount} />
      </div>
    </div>
  );
}

export default EffectEventDemo;
