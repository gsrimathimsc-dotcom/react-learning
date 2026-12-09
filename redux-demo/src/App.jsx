import { useState } from "react";
import { GrandParent } from "./component/GrandParent";

function App() {
  const [state, setState] = useState({ count: 0 });
  const user = { name: "Srimathi", role: "Trainer" };

  return (
    <>
      <h1>Prop Drilling</h1>
      <h3>count : {state.count}</h3>

      <button
        onClick={() => {
          setState({ ...state, count: state.count + 1 });
        }}
      >
        Increment
      </button>

{/*      <GrandParent user={user} />*/}
    </>
  );
}

export default App;