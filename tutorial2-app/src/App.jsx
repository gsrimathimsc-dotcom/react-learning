// App.jsx
import FocusInput from "./refs/FocusInput";
import RefVsState from "./refs/RefVsState";
import Stopwatch from "./refs/Stopwatch";
import ScrollToProduct from "./refs/ScrollToProduct";
import CustomInput from "./refs/CustomInput";

function App() {
  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
        maxWidth: "750px",
        margin: "0 auto",
      }}
    >
      <h1>Tutorial 37 - Refs and useRef</h1>

      <h2>1. Access a DOM Element</h2>
      <FocusInput />

      <h2>2. useRef vs useState</h2>
      <RefVsState />

      <h2>3. Stopwatch (store the timer id)</h2>
      <Stopwatch />

      <h2>4. Scroll to an Element</h2>
      <ScrollToProduct />

      <h2>5. Pass a Ref to a Child</h2>
      <CustomInput />
    </div>
  );
}

export default App;
