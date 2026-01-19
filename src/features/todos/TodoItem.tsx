import { Todo } from "./types";
import { toggleTodo, deleteTodo } from "./todosSlice";
import { useAppDispatch } from "../../app/hooks";

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  const dispatch = useAppDispatch();

  return (
    <div style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => dispatch(toggleTodo(todo.id))}
          aria-label={`Toggle todo: ${todo.title}`}
        />
        <span>{todo.title}</span>
      </label>
      <small> (Due: {todo.dueDate || "No date"})</small>
      <button onClick={() => dispatch(deleteTodo(todo.id))} className="deletebtn">Delete</button>
    </div>
  );
}
