// AutoFocusForm.jsx
import { useRef, useEffect, useState } from "react";

function AutoFocusForm() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const phoneRef = useRef(null);
  const [message, setMessage] = useState("");

  // Focus the first input when the page loads
  useEffect(() => {
    nameRef.current.focus();
  }, []);

  // Pressing Enter moves to the next field
  function handleKeyDown(e, nextRef) {
    if (e.key === "Enter") {
      e.preventDefault();
      nextRef.current.focus();
    }
  }

  // On submit, focus the FIRST empty field
  function handleSubmit(e) {
    e.preventDefault();
    const fields = [
      { ref: nameRef, label: "Name" },
      { ref: emailRef, label: "Email" },
      { ref: phoneRef, label: "Phone" },
    ];

    for (const field of fields) {
      if (field.ref.current.value.trim() === "") {
        field.ref.current.focus();
        field.ref.current.style.border = "2px solid red";
        setMessage(`⚠ Please fill in ${field.label}`);
        return;
      }
      field.ref.current.style.border = "1px solid #ccc";
    }
    setMessage(`✅ Order placed for ${nameRef.current.value}`);
  }

  const inputStyle = {
    padding: "6px",
    margin: "4px 0",
    width: "220px",
    border: "1px solid #ccc",
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <input
        ref={nameRef}
        placeholder="Name"
        style={inputStyle}
        onKeyDown={(e) => handleKeyDown(e, emailRef)}
      />
      <br />
      <input
        ref={emailRef}
        placeholder="Email"
        style={inputStyle}
        onKeyDown={(e) => handleKeyDown(e, phoneRef)}
      />
      <br />
      <input ref={phoneRef} placeholder="Phone" style={inputStyle} />
      <br />
      <button type="submit">Place Order</button>
      <p>{message}</p>
    </form>
  );
}

export default AutoFocusForm;
