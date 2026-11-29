// App.jsx
import WithoutCallback from "./callback/WithoutCallback";
import WithCallback from "./callback/WithCallback";
import CallbackWithEffect from "./callback/CallbackWithEffect";

function App() {
  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
      }}
    >
      <h1>useCallback</h1>

      <h2>1 & 2. Child Re-renders: Without vs With useCallback</h2>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        <WithoutCallback />
        <WithCallback />
      </div>

      <h2>3. useCallback as a useEffect Dependency</h2>
      <CallbackWithEffect />
    </div>
  );
}

export default App;
