import EffectBasics from "./effects/EffectBasics";
import EffectCleanup from "./effects/EffectCleanup";
import FetchUser from "./effects/FetchUser";
import ChatRoomDemo from "./effects/ChatRoom";
import UseIdForm from "./effects/UseIdForm";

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
      <h1>useEffect, useEffectEvent, useId</h1>

      <h2>1. useEffect - Dependency Patterns</h2>
      <EffectBasics />

      <h2>2. useEffect - Cleanup</h2>
      <EffectCleanup />

      <h2>3. useEffect - Fetch API Data</h2>
      <FetchUser />

      <h2>4. useEffectEvent - Chat Room</h2>
      <ChatRoomDemo />

      <h2>5. useId - Accessible Forms</h2>
      <UseIdForm />
    </div>
  );
}

export default App;
