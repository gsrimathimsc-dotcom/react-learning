import { useOnlineStatus } from "./useOnlineStatus";
import { useCart } from "./useCart";
import { useLocalStorage } from "./useLocalStorage";

const products = [
  { id: 1, name: "Teddy Bear", price: 499 },
  { id: 2, name: "RC Car", price: 1299 },
  { id: 3, name: "Puzzle Set", price: 349 },
];

const box = {
  border: "1px solid #ccc",
  borderRadius: "6px",
  padding: "10px",
  margin: "10px 0",
};

function StatusBar() {
  const isOnline = useOnlineStatus();

  return (
    <div style={{ ...box, backgroundColor: isOnline ? "#e8f5e9" : "#ffebee" }}>
      {isOnline
        ? "🟢 You are online"
        : "🔴 You are offline - check your internet"}
    </div>
  );
}

function ShoppingCart() {
  const { items, addItem, removeItem, clearCart, count, total } = useCart();

  return (
    <div style={box}>
      <h3 style={{ marginTop: 0 }}>Products</h3>
      {products.map((p) => (
        <p key={p.id}>
          {p.name} - ₹{p.price} <button onClick={() => addItem(p)}>Add</button>
        </p>
      ))}

      <h3>🛒 Cart ({count} items)</h3>
      {items.length === 0 && <p style={{ color: "gray" }}>Cart is empty</p>}
      {items.map((item) => (
        <p key={item.id}>
          {item.name} × {item.qty} = ₹{item.price * item.qty}{" "}
          <button onClick={() => removeItem(item.id)}>❌</button>
        </p>
      ))}
      <p>
        <b>Total: ₹{total}</b>
      </p>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}

function UserSettings() {
  const [userName, setUserName] = useLocalStorage("userName", "Guest");
  const [darkMode, setDarkMode] = useLocalStorage("darkMode", false);

  return (
    <div
      style={{
        ...box,
        backgroundColor: darkMode ? "#333" : "#fff",
        color: darkMode ? "#fff" : "#000",
      }}
    >
      <h3 style={{ marginTop: 0 }}>Settings (saved in localStorage)</h3>
      <input
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />{" "}
      <label>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={(e) => setDarkMode(e.target.checked)}
        />{" "}
        Dark Mode
      </label>
      <p>Hello, {userName}!</p>
    </div>
  );
}

function DebugValueDemo() {
  return (
    <div>
      <StatusBar />
      <ShoppingCart />
      <UserSettings />
    </div>
  );
}

export default DebugValueDemo;
