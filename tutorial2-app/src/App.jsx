import LanguageDemo from "./language/LanguageDemo";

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
      <h1>useContext (Language Switcher)</h1>
      <LanguageDemo />
    </div>
  );
}

export default App;
