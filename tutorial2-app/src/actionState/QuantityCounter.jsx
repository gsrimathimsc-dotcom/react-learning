// QuantityCounter.jsx
import { useActionState } from "react";
import { wait } from "./fakeApi";

// previousState is the current quantity. The return value becomes the new quantity.
async function updateQuantity(previousState, formData) {
  const change = formData.get("change"); // which button was clicked
  await wait(700); // pretend to update the cart on the server

  if (change === "add") {
    return previousState < 5 ? previousState + 1 : previousState; // max 5
  }
  if (change === "remove") {
    return previousState > 0 ? previousState - 1 : 0;
  }
  return previousState;
}

function QuantityCounter() {
  const [quantity, formAction, isPending] = useActionState(updateQuantity, 0);

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <h4 style={{ margin: "0 0 8px" }}>🧸 Teddy Bear - ₹499</h4>

      <form
        action={formAction}
        style={{ display: "flex", gap: "10px", alignItems: "center" }}
      >
        {/* The clicked button's name and value are sent in formData */}
        <button type="submit" name="change" value="remove" disabled={isPending}>
          -
        </button>
        <b>{isPending ? "..." : quantity}</b>
        <button type="submit" name="change" value="add" disabled={isPending}>
          +
        </button>
      </form>

      <p>
        Total: ₹{quantity * 499}{" "}
        {quantity === 5 && (
          <small style={{ color: "orange" }}>(max 5 per order)</small>
        )}
      </p>
    </div>
  );
}

export default QuantityCounter;
