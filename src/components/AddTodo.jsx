import React, { useState } from "react";
import { addTodo } from "../services/TodoService";

const STATUS_OPTIONS = ["Pending", "In Progress", "Completed"];

export default function AddTodo() {
  const [form, setForm] = useState({
    projectName: "",
    task: "",
    status: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTodo(form);
      setMessage("Project added successfully!");
      setForm({ projectName: "", task: "", status: "" });
    } catch (err) {
      setMessage("Error: " + err.message);
    }
  };

  return (
    <div>
      <h2>Add New Project</h2>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Project Name:</label><br />
          <input
            type="text"
            name="projectName"
            value={form.projectName}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Task:</label><br />
          <input
            type="text"
            name="task"
            value={form.task}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Status:</label><br />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            required
          >
            <option value="" disabled>-- Select Status --</option>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        <br />
        <button type="submit">Add Project</button>
      </form>
    </div>
  );
}
