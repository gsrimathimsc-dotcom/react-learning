// CustomInput.jsx
import { useRef } from "react";

// React 19: a child can receive "ref" as a normal prop
function SearchInput({ ref, placeholder }) {
  return (
    <input
      ref={ref}
      placeholder={placeholder}
      style={{
        padding: "8px",
        border: "2px solid #6a1b9a",
        borderRadius: "4px",
        width: "220px",
      }}
    />
  );
}

function CustomInput() {
  const searchRef = useRef(null);

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <SearchInput ref={searchRef} placeholder="🔍 Search toys..." />{" "}
      <button onClick={() => searchRef.current.focus()}>Focus Search</button>
    </div>
  );
}

export default CustomInput;
