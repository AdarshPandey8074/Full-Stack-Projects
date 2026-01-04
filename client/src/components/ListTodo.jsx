import { useEffect, useState } from "react";
import axios from "axios";
import Todo from "./Todo";
import Input from "./Input";

export default function ListTodo() {
  const [todos, setTodos] = useState([]);

  const loadTodos = async () => {
    const res = await axios.get("/api/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    loadTodos();
  }, []);

  return (
    <div className="card aura-dashboard aura-animate">
      <h2>🔥 Top 3 Priority Tasks</h2>

      {todos.length >= 3 && (
        <p style={{ color: "#ff4d4f", fontWeight: 600 }}>
          ⚠ Maximum 3 active tasks allowed
        </p>
      )}

      <Input reload={loadTodos} count={todos.length} />

      {todos.map((todo) => (
        <Todo key={todo._id} todo={todo} reload={loadTodos} />
      ))}
    </div>
  );
}
