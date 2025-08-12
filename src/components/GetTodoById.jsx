import React, { useState } from "react";
import { getTodoById } from "../services/TodoService";

export default function GetTodoById() {
  const [id, setId] = useState("");
  const [todo, setTodo] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTodo(null);
    setError("");

    try {
      const result = await getTodoById(id);
      setTodo(result);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>Get Project by ID</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="number"
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="Enter Project ID"
          required
        />
        <button type="submit">Fetch</button>
      </form>

      <br />

      {error && <p style={{ color: "red" }}>{error}</p>}

      {todo && (
        <div>
          <h4>Project Details:</h4>
          <p><strong>Project Name:</strong> {todo.projectName}</p>
          <p><strong>Task:</strong> {todo.task}</p>
          <p><strong>Status:</strong> {todo.status}</p>
        </div>
      )}
    </div>
  );
}
