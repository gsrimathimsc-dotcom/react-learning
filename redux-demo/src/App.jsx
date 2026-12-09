import { GrandParent } from "./component/GrandParent";
import { TodoInput } from "./component/ToDoInput";
import { TodoList } from "./component/TodoList";

function App() {
  return (
    <>
      <h1>Redux Todo</h1>
      <TodoInput />
      <TodoList />
      <hr />
      <GrandParent />
    </>
  );
}

export default App;