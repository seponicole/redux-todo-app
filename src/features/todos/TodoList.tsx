import TodoItem from "./TodoItem";
import { useAppSelector } from "../../app/hooks";

export default function TodoList() {
  const todos = useAppSelector(state => state.todos);

  return (
    <div>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

// redux gives data, react renders it