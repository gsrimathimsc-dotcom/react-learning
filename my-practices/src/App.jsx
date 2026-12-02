import "./App.css";
//import { LearnComponents } from "./Components/LearnComponents";

//import {Header} from "./Components//Header";
import { Student } from "./Components/Student";

function App() {
  return (
    
      <>
       { /*<div> SRIMATHI</div>
       <LearnComponents />
       <Header/>*/}
       <Student name = "Lakshana" age={30} isMarried={true}/>
       <Student name = "Vedarth" age={20} isMarried={false}/>
       <Student name = "Devi" age={30} isMarried={true}/>


      </>
    
  );
}

export default App;
