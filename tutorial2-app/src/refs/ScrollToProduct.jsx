// ScrollToProduct.jsx
import { useRef } from "react";

const products = [
  { id: 1, name: "Teddy Bear", color: "#ffe0b2" },
  { id: 2, name: "RC Car", color: "#bbdefb" },
  { id: 3, name: "Puzzle Set", color: "#c8e6c9" },
  { id: 4, name: "Toy Train", color: "#f8bbd0" },
];

function ScrollToProduct() {
  // ONE ref that holds many elements (a Map of id → element)
  const itemsRef = useRef(new Map());

  function scrollTo(id) {
    const element = itemsRef.current.get(id);
    element.scrollIntoView({ behavior: "smooth", block: "nearest" });
    element.style.outline = "3px solid red";
    setTimeout(() => (element.style.outline = "none"), 1000);
  }

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      {products.map((p) => (
        <button
          key={p.id}
          onClick={() => scrollTo(p.id)}
          style={{ marginRight: "5px" }}
        >
          Go to {p.name}
        </button>
      ))}

      <div
        style={{
          height: "150px",
          overflowY: "scroll",
          marginTop: "10px",
          border: "1px solid #999",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            // ref callback: saves each element in the Map
            ref={(element) => {
              if (element) itemsRef.current.set(p.id, element);
              else itemsRef.current.delete(p.id);
            }}
            style={{
              height: "120px",
              backgroundColor: p.color,
              padding: "10px",
              margin: "5px",
            }}
          >
            <h3>{p.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ScrollToProduct;
