import { useState, useMemo } from "react";

const initialItems = [
  { id: 1, name: "Teddy Bear", price: 499, qty: 2 },
  { id: 2, name: "RC Car", price: 1299, qty: 1 },
  { id: 3, name: "Puzzle Set", price: 349, qty: 3 },
];

function CartTotals() {
  const [items, setItems] = useState(initialItems);
  const [coupon, setCoupon] = useState("");
  const [note, setNote] = useState("");

  const totals = useMemo(() => {
    console.log("💰 Calculating cart totals...");
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0,
    );
    const discount =
      coupon.toUpperCase() === "TOY10" ? Math.round(subtotal * 0.1) : 0;
    const gst = Math.round((subtotal - discount) * 0.18);
    const delivery = subtotal >= 1000 ? 0 : 60;
    return {
      subtotal,
      discount,
      gst,
      delivery,
      grandTotal: subtotal - discount + gst + delivery,
    };
  }, [items, coupon]);

  function changeQty(id, amount) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.max(1, item.qty + amount) }
          : item,
      ),
    );
  }

  return (
    <div
      style={{ border: "1px solid #1976d2", padding: "10px", margin: "10px 0" }}
    >
      {items.map((item) => (
        <p key={item.id}>
          {item.name} - ₹{item.price} ×{" "}
          <button onClick={() => changeQty(item.id, -1)}>-</button> {item.qty}{" "}
          <button onClick={() => changeQty(item.id, 1)}>+</button>
        </p>
      ))}
      <input
        value={coupon}
        onChange={(e) => setCoupon(e.target.value)}
        placeholder="Coupon (TOY10)"
      />{" "}
      <input
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Gift note"
      />
      <table style={{ marginTop: "10px" }}>
        <tbody>
          <tr>
            <td>Subtotal</td>
            <td>₹{totals.subtotal}</td>
          </tr>
          <tr>
            <td>Discount</td>
            <td style={{ color: "green" }}>-₹{totals.discount}</td>
          </tr>
          <tr>
            <td>GST (18%)</td>
            <td>₹{totals.gst}</td>
          </tr>
          <tr>
            <td>Delivery</td>
            <td>{totals.delivery === 0 ? "FREE" : `₹${totals.delivery}`}</td>
          </tr>
          <tr>
            <td>
              <b>Grand Total</b>
            </td>
            <td>
              <b>₹{totals.grandTotal}</b>
            </td>
          </tr>
        </tbody>
      </table>
      {note && <p>🎁 Note: {note}</p>}
      <small>
        Typing a gift note does NOT recalculate the totals (check the console).
      </small>
    </div>
  );
}

export default CartTotals;
