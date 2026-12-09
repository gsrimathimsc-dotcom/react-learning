import { useSelector, useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../features/todo/todoSlice";

export function TodoList() {
  const items = useSelector((state) => state.todo.items);
  const dispatch = useDispatch();

  return (
    <ul>
      {items.map((t) => (
        <li key={t.id}>
          <span
            onClick={() => dispatch(toggleTodo(t.id))}
            style={{
              textDecoration: t.done ? "line-through" : "none",
              cursor: "pointer",
            }}
          >
            {t.text}
          </span>
          <button onClick={() => dispatch(deleteTodo(t.id))}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
