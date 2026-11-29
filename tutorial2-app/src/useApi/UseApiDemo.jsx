// UseApiDemo.jsx
import { use, useState } from "react";
import { ThemeContext, UserContext, DiscountContext } from "./contexts";

const box = {
  border: "1px solid #ccc",
  borderRadius: "6px",
  padding: "10px",
  margin: "10px 0",
};

// ================= 1. Basic: same as useContext =================
function ThemeLabel() {
  const theme = use(ThemeContext);
  return (
    <p>
      Current theme: <b>{theme}</b>
    </p>
  );
}

// ================= 2. use() inside an IF =================
// useContext can't be called inside if, but use() can.
function PriceTag({ price, showDiscount }) {
  if (showDiscount) {
    const discount = use(DiscountContext); // ✅ read only when needed
    const finalPrice = Math.round(price - (price * discount) / 100);
    return (
      <p>
        <s>₹{price}</s> <b style={{ color: "green" }}>₹{finalPrice}</b> (
        {discount}% off)
      </p>
    );
  }
  return <p>₹{price}</p>;
}

// ================= 3. use() AFTER an early return =================
function WelcomeMessage({ isGuestMode }) {
  if (isGuestMode) {
    return <p>👋 Welcome, Guest! Please log in.</p>; // exits early
  }

  const user = use(UserContext); // ✅ allowed after return
  return (
    <p>
      👋 Welcome back, <b>{user?.name ?? "Unknown"}</b>!
    </p>
  );
}

// ================= 4. use() inside a LOOP (map) =================
function ProductList({ products }) {
  return (
    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
      {products.map((p) => {
        const theme = use(ThemeContext); // ✅ allowed inside map
        return (
          <div
            key={p.id}
            style={{
              ...box,
              width: "150px",
              backgroundColor: theme === "dark" ? "#333" : "#fff",
              color: theme === "dark" ? "#fff" : "#000",
            }}
          >
            <h4 style={{ margin: "0 0 5px" }}>{p.name}</h4>
            <PriceTag price={p.price} showDiscount={p.onSale} />
          </div>
        );
      })}
    </div>
  );
}

// ================= 5. Reading several contexts =================
function Navbar() {
  const theme = use(ThemeContext);
  const user = use(UserContext);
  const discount = use(DiscountContext);

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        backgroundColor: "#1976d2",
        color: "white",
        borderRadius: "6px",
      }}
    >
      <b>🧸 Toy Store</b>
      <span>
        {theme === "dark" ? "🌙" : "☀️"} | 👤 {user ? user.name : "Guest"} | 🏷
        Sale: {discount}%
      </span>
    </nav>
  );
}

// ================= PARENT: holds the state and provides it =================
function UseApiDemo() {
  const [theme, setTheme] = useState("light");
  const [user, setUser] = useState({ name: "Srimathi" });
  const [discount, setDiscount] = useState(10);
  const [guestMode, setGuestMode] = useState(false);

  const products = [
    { id: 1, name: "Teddy Bear", price: 499, onSale: true },
    { id: 2, name: "RC Car", price: 1299, onSale: false },
    { id: 3, name: "Puzzle Set", price: 349, onSale: true },
  ];

  return (
    // React 19: <Context value={...}> works without .Provider
    <ThemeContext value={theme}>
      <UserContext value={user}>
        <DiscountContext value={discount}>
          <div
            style={{
              backgroundColor: theme === "dark" ? "#1e1e1e" : "#f9f9f9",
              color: theme === "dark" ? "#fff" : "#000",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <Navbar />

            {/* Controls */}
            <div style={box}>
              <button
                onClick={() =>
                  setTheme((t) => (t === "light" ? "dark" : "light"))
                }
              >
                Toggle Theme
              </button>{" "}
              <button
                onClick={() =>
                  setUser((u) => (u ? null : { name: "Srimathi" }))
                }
              >
                {user ? "Logout" : "Login"}
              </button>{" "}
              <button onClick={() => setGuestMode((g) => !g)}>
                Guest Mode: {guestMode ? "ON" : "OFF"}
              </button>{" "}
              Discount:{" "}
              <select
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value))}
              >
                <option value={0}>0%</option>
                <option value={10}>10%</option>
                <option value={25}>25%</option>
              </select>
            </div>

            <div style={box}>
              <h3>1. Basic use()</h3>
              <ThemeLabel />
            </div>

            <div style={box}>
              <h3>3. use() after an early return</h3>
              <WelcomeMessage isGuestMode={guestMode} />
            </div>

            <div style={box}>
              <h3>2 & 4. use() inside if and map</h3>
              <ProductList products={products} />
            </div>
          </div>
        </DiscountContext>
      </UserContext>
    </ThemeContext>
  );
}

export default UseApiDemo;
