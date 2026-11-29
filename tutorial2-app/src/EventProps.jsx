import { useState } from "react";

function ToyCard({ id, title, price, onAddToCart, onRemove, onHover }) {
  return (
    <div
      onMouseEnter={() => onHover(title)}
      style={{
        border: "1px solid #ccc",
        borderRadius: "6px",
        padding: "10px",
        width: "170px",
      }}
    >
      <h4 style={{ margin: "0 0 5px" }}>{title}</h4>
      <p style={{ margin: "0 0 8px" }}>₹{price}</p>
      <button onClick={() => onAddToCart(title, price)}>
        Add to Cart
      </button>{" "}
      <button onClick={() => onRemove(id)}>❌</button>
    </div>
  );
}

function CustomButton({ label, color, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: color,
        color: "white",
        border: "none",
        padding: "8px 14px",
        marginRight: "6px",
      }}
    >
      {label}
    </button>
  );
}

function SearchBox({ onSearch }) {
  return (
    <input
      placeholder="Search toys..."
      onChange={(e) => onSearch(e.target.value)}
      style={{ padding: "6px", width: "220px", marginBottom: "10px" }}
    />
  );
}

function EventProps() {
  const [toys, setToys] = useState([
    { id: 1, title: "Teddy Bear", price: 499 },
    { id: 2, title: "RC Car", price: 1299 },
    { id: 3, title: "Building Blocks", price: 799 },
  ]);
  const [cart, setCart] = useState([]);
  const [hovered, setHovered] = useState("");
  const [search, setSearch] = useState("");

  function handleAddToCart(title, price) {
    setCart([...cart, { title, price }]);
  }

  function handleRemove(id) {
    setToys(toys.filter((toy) => toy.id !== id));
  }

  function handleClearCart() {
    setCart([]);
  }

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const visibleToys = toys.filter((toy) =>
    toy.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div
      style={{ border: "1px solid #1976d2", padding: "15px", margin: "10px 0" }}
    >
      <SearchBox onSearch={setSearch} />

      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {visibleToys.map((toy) => (
          <ToyCard
            key={toy.id}
            id={toy.id}
            title={toy.title}
            price={toy.price}
            onAddToCart={handleAddToCart}
            onRemove={handleRemove}
            onHover={setHovered}
          />
        ))}
      </div>

      <p>
        👀 Last hovered: <b>{hovered}</b>
      </p>

      <h3>
        🛒 Cart ({cart.length} items) - Total: ₹{total}
      </h3>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            {item.title} - ₹{item.price}
          </li>
        ))}
      </ul>

      <CustomButton
        label="Clear Cart"
        color="#d32f2f"
        onClick={handleClearCart}
      />
      <CustomButton
        label="Checkout"
        color="#2e7d32"
        onClick={() => alert("Total: ₹" + total)}
      />
    </div>
  );
}

export default EventProps;
