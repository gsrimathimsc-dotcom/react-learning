import { useId, useState } from "react";

function PasswordField({ label }) {
  const passwordId = useId();
  const hintId = useId();
  const [value, setValue] = useState("");
  const isValid = value.length >= 8;

  return (
    <div style={{ margin: "10px 0" }}>
      <label htmlFor={passwordId}>{label}: </label>
      <input
        id={passwordId}
        type="password"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-describedby={hintId}
        style={{
          border: value && !isValid ? "2px solid red" : "1px solid #ccc",
        }}
      />
      <p
        id={hintId}
        style={{
          margin: "3px 0",
          fontSize: "13px",
          color: isValid ? "green" : "gray",
        }}
      >
        {isValid ? "✅ Strong enough" : "Must be at least 8 characters"}
      </p>
      <small style={{ color: "#999" }}>
        Generated ids → input: <code>{passwordId}</code> | hint:{" "}
        <code>{hintId}</code>
      </small>
    </div>
  );
}

function AddressForm() {
  const id = useId();

  return (
    <fieldset style={{ margin: "10px 0" }}>
      <legend>Delivery Address</legend>
      <label htmlFor={`${id}-street`}>Street: </label>
      <input id={`${id}-street`} />
      <br />
      <br />
      <label htmlFor={`${id}-city`}>City: </label>
      <input id={`${id}-city`} />
      <br />
      <br />
      <label htmlFor={`${id}-pin`}>PIN Code: </label>
      <input id={`${id}-pin`} maxLength={6} />
      <p>
        <small style={{ color: "#999" }}>
          Base id: <code>{id}</code> → {id}-street, {id}-city, {id}-pin
        </small>
      </p>
    </fieldset>
  );
}

function UseIdForm() {
  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      <h4 style={{ marginTop: 0 }}>Create Account</h4>
      <PasswordField label="Password" />
      <PasswordField label="Confirm Password" />
      <AddressForm />
      <AddressForm />
      <small>
        Click any label: it focuses ITS OWN input, even though the same
        component is used twice.
      </small>
    </div>
  );
}

export default UseIdForm;
