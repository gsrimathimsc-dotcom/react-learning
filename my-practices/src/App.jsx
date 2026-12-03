import "./App.css";
import PropTypes from "prop-types";
import { ChildComponents } from "./Components/ChildComponents";
//import { LearnComponents } from "./Components/LearnComponents";

//import {Header} from "./Components//Header";
import { Student } from "./Components/Student";

function App() {
  return (
    <>
      {/*<div> SRIMATHI</div>
       <LearnComponents />
       <Header/>*/}
      <Student name="Lakshana" age={30} isMarried={true} />
      <Student name="Vedarth" age={20} isMarried={false} />
      <Student name="Devi" age={30} isMarried={true} />

      <Student />
      <ChildComponents>
        <h2>Hello Srimathi</h2>
        <p>This text is passed as children.</p>
      </ChildComponents>
    </>
  );
}

Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  isMarried: PropTypes.bool,
};
Student.defaultProps = {
  name: "NoName",
  age: 0,
  isMarried: false,
};

export default App;
