function AndOperatorDemo({ name, isAdmin, cartCount, discount }) {
  return (
    <div
      style={{ border: "1px solid #1976d2", padding: "10px", margin: "10px 0" }}
    >
      <h3>Hello, {name}</h3>

      {isAdmin && <p style={{ color: "purple" }}>⭐ Admin Panel Access</p>}

      {cartCount > 0 && <p>🛒 You have {cartCount} item(s) in your cart</p>}

      {discount > 0 && (
        <p style={{ color: "green" }}>🎉 {discount}% discount applied!</p>
      )}
    </div>
  );
}

export default AndOperatorDemo;
