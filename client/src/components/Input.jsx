import { useState } from "react";
import axios from "axios";

export default function Input({ reload, count }) {
  const [action, setAction] = useState("");
  const [priority, setPriority] = useState(1);

  const submit = async () => {
    const trimmedAction = action.trim();

    if (!trimmedAction) {
      alert("Task cannot be empty");
      return;
    }

    if (count >= 3) {
      alert("Only TOP 3 priority tasks allowed");
      return;
    }

    await axios.post("/api/todos", {
      action: `P${priority}: ${trimmedAction}`,
    });

    setAction("");
    setPriority(1);
    reload();
  };

  return (
    <div className="card aura-dashboard aura-animate">
      <h3>Add Priority Task</h3>

      <input
        placeholder="Task name"
        value={action}
        onChange={(e) => setAction(e.target.value)}
      />

      <select
        value={priority}
        onChange={(e) => setPriority(Number(e.target.value))}
      >
        <option value={1}>Priority 1 (High)</option>
        <option value={2}>Priority 2</option>
        <option value={3}>Priority 3</option>
      </select>

      <button onClick={submit}>Add Task</button>
    </div>
  );
}
