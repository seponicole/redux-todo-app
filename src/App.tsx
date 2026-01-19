import TodoInput from "./features/todos/TodoInput";
import TodoList from "./features/todos/TodoList";
import "./index.css";

export default function App() {
  return (
    <div className="app">
      <h1>Redux Toolkit Todo App</h1>
      <TodoInput />
      <div className="divider" />
      <TodoList />
    </div>
  );
}
