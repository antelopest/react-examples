import './App.css';

import { useState } from "react";

type Todo = {
  id: string;
  text: string;
  done: boolean;
}

export default function App() {

  const [todos, setTodos] = useState<Todo[]>([]);
  const [value, setValue] = useState("");

  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    const trimmedValue = value.trim();

    if (!trimmedValue) return;

    const todo: Todo = {
      id: crypto.randomUUID(),
      text: trimmedValue,
      done: false,
    }

    setTodos((prev) => [...prev, todo]);
    setValue("");
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  }

  const handleToggleTodo = (id: string) => {
    setTodos((prev) => {
      return prev.map(todo => {
        return todo.id === id ? { ...todo, done: !todo.done } : todo
      });
    });
  }

  return (
    <main>
      <h1>Todo List</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="todo">New todo:</label>
        <input id="todo" name="todo" value={value} type="text" onChange={handleInputChange}></input>
        <button type="submit">Add</button>
      </form>

      <h3>Todos:</h3>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}
            onClick={() => handleToggleTodo(todo.id)}
            style={{ textDecoration: todo.done ? "line-through" : "none" }}
          >
            {todo.text}
          </li>
        ))}
      </ul>
    </main>
  );
}