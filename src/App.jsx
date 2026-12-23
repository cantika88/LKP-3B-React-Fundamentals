
import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import TodoStats from "./components/TodoStats";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(() => {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const tambahTodo = (text) => {
    const todoBaru = {
      id: Date.now(),
      text: text,
      selesai: false,
    };

    setTodos([...todos, todoBaru]);
  };

  const hapusTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleSelesai = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, selesai: !todo.selesai }
          : todo
      )
    );
  };

  return (
    <div className="app">
      <h1>To-Do List React</h1>

      <TodoForm onTambah={tambahTodo} />

      <TodoStats todos={todos} />

      <TodoList
        todos={todos}
        onHapus={hapusTodo}
        onToggle={toggleSelesai}
      />
    </div>
  );
}

export default App;
