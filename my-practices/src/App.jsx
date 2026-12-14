import "./App.css";
import { RegForm } from "./Components/RegForm";
{/*import { LearnComponents } from "./Components/LearnComponents";
import { Header } from "./Components/Header";
import { Student } from "./Components/Student";
import { ChildComponents } from "./Components/ChildComponents";
import { ArraySample } from "./Components/ArraySample";
import { OneofSample } from "./Components/OneofSample";
import MultiTypeComponent from "./Components/MultiTypeComponent";
import { FunctionSample } from "./Components/FunctionSample";*/}

function App() {
  {/*const handleClick = () => {
    alert("button Clicked");
  };

{/*  const items = [
    { id: 1, name: "Item 1" },
    { id: 2, name: "Item 2" },
    { id: 3, name: "Item 3" },
    { id: 4, name: "Item 4" },
  ];*/}

  return (
    <>
      <RegForm />

      {/*<LearnComponents />
      <Header />

      <Student name="Lakshana" age={30} isMarried={true} />
      <Student name="Vedarth" age={20} isMarried={false} />
      <Student name="Devi" age={30} isMarried={true} />
      <Student />

      <ChildComponents>
        <h2>Hello Srimathi</h2>
        <p>This text is passed as children.</p>
      </ChildComponents>

      <ArraySample items={items} />

      <OneofSample color="red" />

      <MultiTypeComponent value="Hello" />
      <MultiTypeComponent value={45} />
      <MultiTypeComponent value={true} />

      <div>Parent Component</div>
      <FunctionSample handleClick={handleClick} />*/}
      
    </>
  );
}

export default App;