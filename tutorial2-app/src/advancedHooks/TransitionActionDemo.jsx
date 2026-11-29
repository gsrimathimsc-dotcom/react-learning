import { useState, useTransition } from "react";

function fakeSaveToServer(name) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (name.trim().toLowerCase() === "error") {
        reject(new Error("Server error - could not save"));
      } else {
        resolve({ id: Date.now(), name: name.trim() });
      }
    }, 1500);
  });
}

function TransitionActionDemo() {
  const [name, setName] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleAdd() {
    if (name.trim() === "") return;

    startTransition(async () => {
      setError("");
      try {
        const saved = await fakeSaveToServer(name);
        startTransition(() => {
          setWishlist((prev) => [...prev, saved]);
          setName("");
        });
      } catch (err) {
        startTransition(() => {
          setError(err.message);
        });
      }
    });
  }

  return (
    <div
      style={{ border: "2px solid #1976d2", padding: "10px", margin: "10px 0" }}
    >
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder='Toy name (type "error" to fail)'
        disabled={isPending}
        style={{ width: "230px" }}
      />{" "}
      <button onClick={handleAdd} disabled={isPending}>
        {isPending ? "⏳ Saving..." : "❤️ Add to Wishlist"}
      </button>
      {error && <p style={{ color: "red" }}>❌ {error}</p>}
      <h4>Wishlist ({wishlist.length})</h4>
      {wishlist.length === 0 ? (
        <p style={{ color: "gray" }}>No items yet</p>
      ) : (
        <ul>
          {wishlist.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TransitionActionDemo;
