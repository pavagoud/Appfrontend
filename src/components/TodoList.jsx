import React, { useEffect, useState} from "react";
import { getAllTodos } from "../services/TodoService";


export default function TodoList() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() =>{
        getAllTodos()
        .then(setTodos)
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, []);

    return(
        <div>
            <h2> All Todo Projects</h2>

            {loading && <p> Loading ...</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

      {!loading && !error && todos.length === 0 && (
        <p>No TODOs found.</p>
      )}

      {!loading && !error && todos.length > 0 && (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <strong>{todo.projectName}</strong> — {todo.task} ({todo.status})
            </li>
          ))}
        </ul>
      )}

        </div>
    );
}