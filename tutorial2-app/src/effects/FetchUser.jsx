import { useState, useEffect } from "react";

function FetchUser() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadUser() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
          {
            signal: controller.signal,
          },
        );
        if (!response.ok)
          throw new Error("User not found (status " + response.status + ")");
        const data = await response.json();
        setUser(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setUser(null);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadUser();

    return () => controller.abort();
  }, [userId]);

  return (
    <div
      style={{ border: "1px solid #1976d2", padding: "10px", margin: "10px 0" }}
    >
      <button
        onClick={() => setUserId((id) => Math.max(1, id - 1))}
        disabled={userId === 1}
      >
        ◀ Prev
      </button>{" "}
      <b>Customer #{userId}</b>{" "}
      <button onClick={() => setUserId((id) => id + 1)}>Next ▶</button>
      {loading && <p>⏳ Loading...</p>}
      {error && <p style={{ color: "red" }}>❌ {error}</p>}
      {!loading && user && (
        <div>
          <h3 style={{ margin: "8px 0" }}>{user.name}</h3>
          <p style={{ margin: "2px 0" }}>📧 {user.email}</p>
          <p style={{ margin: "2px 0" }}>📍 {user.address.city}</p>
          <p style={{ margin: "2px 0" }}>🏢 {user.company.name}</p>
        </div>
      )}
      <small>Users 1–10 exist. Go to #11 to see the error.</small>
    </div>
  );
}

export default FetchUser;
