// NewsletterForm.jsx
import { useActionState } from "react";
import { subscribeEmail } from "./fakeApi";
import SubmitButton from "./SubmitButton";

// The action: receives (previousState, formData) and returns the new state
async function subscribeAction(previousState, formData) {
  const email = formData.get("email");

  // Validation
  if (!email || !email.includes("@")) {
    return { success: false, message: "⚠ Please enter a valid email" };
  }

  // "Server" call
  try {
    await subscribeEmail(email);
    return {
      success: true,
      message: `🎉 ${email} subscribed! Watch out for toy offers.`,
    };
  } catch (error) {
    return { success: false, message: "❌ " + error.message };
  }
}

function NewsletterForm() {
  const [state, formAction, isPending] = useActionState(subscribeAction, {
    success: false,
    message: "",
  });

  return (
    <div
      style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}
    >
      {/* No onSubmit and no preventDefault, just action={formAction} */}
      <form action={formAction}>
        <input
          name="email"
          placeholder="your@email.com"
          style={{ padding: "6px", width: "220px" }}
        />{" "}
        <SubmitButton label="Subscribe" pendingLabel="Subscribing..." />
      </form>

      {isPending && <p style={{ color: "gray" }}>Contacting server...</p>}

      {state.message && (
        <p style={{ color: state.success ? "green" : "red" }}>
          {state.message}
        </p>
      )}

      <small>Try "test@gmail.com" to see the "already subscribed" error.</small>
    </div>
  );
}

export default NewsletterForm;
