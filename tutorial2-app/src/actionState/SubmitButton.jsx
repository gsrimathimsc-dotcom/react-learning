// SubmitButton.jsx
import { useFormStatus } from "react-dom";

// useFormStatus reads the status of the PARENT <form>, with no props needed
function SubmitButton({ label, pendingLabel }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      style={{
        backgroundColor: pending ? "#999" : "#1976d2",
        color: "white",
        border: "none",
        padding: "8px 16px",
        borderRadius: "4px",
        cursor: pending ? "wait" : "pointer",
      }}
    >
      {pending ? "⏳ " + pendingLabel : label}
    </button>
  );
}

export default SubmitButton;
