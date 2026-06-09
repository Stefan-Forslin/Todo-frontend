"use client";

import { useEffect, useState } from "react";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTitle, setNewTitle] = useState("");
  const API_URL = "http://localhost:3000";

  // Ladda todos
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await fetch(`${API_URL}/todos`);
    const data = await res.json();
    setTodos(data);
  };

  // Skapa todo
  const addTodo = async () => {
    if (!newTitle.trim()) return;

    const res = await fetch(`${API_URL}/todos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTitle, completed: false }),
    });

    const todo = await res.json();
    setTodos([...todos, todo]);
    setNewTitle("");
  };

  // Uppdatera todo
  const updateTodo = async (id: number, completed: boolean) => {
    const res = await fetch(`${API_URL}/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });

    const todo = await res.json();
    setTodos(todos.map(t => t.id === id ? todo : t));
  };

  // Radera todo
  const deleteTodo = async (id: number) => {
    await fetch(`${API_URL}/todos/${id}`, {
      method: "DELETE",
    });

    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">Todo List</h1>

      <div className="mb-6 flex gap-2">
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Ny todo..."
          className="border rounded px-4 py-2 w-full"
        />
        <button
          onClick={addTodo}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="border rounded px-4 py-2 flex items-center gap-3"
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={(e) => updateTodo(todo.id, e.target.checked)}
            />
            <span
              className={
                todo.completed ? "text-gray-500" : ""
              }
            >
              {todo.title}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              className="ml-auto text-red-600"
            >
              Radera
            </button>
          </li>
        ))}
      </ul>

      {todos.length === 0 && (
        <p className="text-gray-500 mt-4">Inga todos än.</p>
      )}
    </main>
  );
}