import { useFormStatus } from "react-dom";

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
