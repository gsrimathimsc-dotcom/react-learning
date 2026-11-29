import DeferredSearch from "./advancedHooks/DeferredSearch";
import EffectEventDemo from "./advancedHooks/EffectEventDemo";
import TransitionActionDemo from "./advancedHooks/TransitionActionDemo";

function App() {
  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
        maxWidth: "850px",
        margin: "0 auto",
      }}
    >
      <h1>Tutorial 35 - useDeferredValue, useEffectEvent, useTransition</h1>

      <h2>1. useDeferredValue</h2>
      <DeferredSearch />

      <h2>2. useEffectEvent</h2>
      <EffectEventDemo />

      <h2>3. useTransition (Async Action)</h2>
      <TransitionActionDemo />
    </div>
  );
}

export default App;
