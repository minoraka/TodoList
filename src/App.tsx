import { useState } from "react";
import TodoInput from "./components/TodoInput";

function App() {
  type Todo = { id: number; text: string; done: boolean };
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");

  const addTodo = (text: string) => {
    setTodos((prev) => [...prev, { id: Date.now(), text, done: false }]);
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }

  const clearDone = () => {
    setTodos((prev) => prev.filter((todo) => !todo.done));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "done") return todo.done;
    return true;
  });

  const toggleFilter = (newFilter: "all" | "active" | "done") => {
    setFilter(newFilter);
  }

  return (
    <>
      <link rel="stylesheet" href="styles.css" />
      <div className="app">
        <h1>Todo</h1>
        <TodoInput onAdd={addTodo} />
        <ul>
          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className={todo.done ? "done" : ""}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </li>
          ))}
        </ul>
      </div>
      <div className="filters">
        <div>
          <button data-filter="all" className={filter === "all" ? "active" : ""} onClick={() => toggleFilter("all")}>Все</button>
          <button data-filter="active" className={filter === "active" ? "active" : ""} onClick={() => toggleFilter("active")}>Активные</button>
          <button data-filter="done" className={filter === "done" ? "active" : ""} onClick={() => toggleFilter("done")}>Выполненные</button>
        </div>
        <button id="clearDone" onClick={clearDone}>Очистить выполненные</button>
      </div>

      <div className="counter" id="counter">Количество задач: {todos.length}</div>
    </>
  );
}

export default App;