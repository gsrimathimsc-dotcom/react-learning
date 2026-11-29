import { useState, useDebugValue } from "react";

export function useCart() {
  const [items, setItems] = useState([]);

  function addItem(product) {
    setItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  function clearCart() {
    setItems([]);
  }

  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  useDebugValue(
    { count, total },
    (cart) => `🛒 ${cart.count} items | ₹${cart.total}`,
  );

  return { items, addItem, removeItem, clearCart, count, total };
}
