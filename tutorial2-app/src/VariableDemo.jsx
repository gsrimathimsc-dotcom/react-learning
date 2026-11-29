function VariableDemo({ orderId, status, amount }) {
  let statusMessage;
  let statusColor;

  if (status === "placed") {
    statusMessage = "📦 Order Placed";
    statusColor = "blue";
  } else if (status === "shipped") {
    statusMessage = "🚚 Order Shipped";
    statusColor = "orange";
  } else if (status === "delivered") {
    statusMessage = "✅ Order Delivered";
    statusColor = "green";
  } else if (status === "cancelled") {
    statusMessage = "❌ Order Cancelled";
    statusColor = "red";
  } else {
    statusMessage = "❓ Unknown Status";
    statusColor = "gray";
  }

  let deliveryCharge;
  if (amount >= 1000) {
    deliveryCharge = 0;
  } else if (amount >= 500) {
    deliveryCharge = 40;
  } else {
    deliveryCharge = 80;
  }

  const total = amount + deliveryCharge;

  let actionButton = null;
  if (status === "placed") {
    actionButton = <button>Cancel Order</button>;
  } else if (status === "delivered") {
    actionButton = <button>Write a Review</button>;
  }

  return (
    <div
      style={{
        border: `2px solid ${statusColor}`,
        padding: "10px",
        margin: "10px 0",
      }}
    >
      <h3>Order #{orderId}</h3>
      <p style={{ color: statusColor, fontWeight: "bold" }}>{statusMessage}</p>
      <p>Amount: ₹{amount}</p>
      <p>Delivery: {deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge}`}</p>
      <p>
        <b>Total: ₹{total}</b>
      </p>
      {actionButton}
    </div>
  );
}

export default VariableDemo;
