import { useState, useEffect } from "react";
import axios from "axios";
import ReminderPopup from "./ReminderPopup";

export default function Todo({ todo, reload }) {
  const [seconds, setSeconds] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

  // Countdown logic
  useEffect(() => {
    if (seconds === null) return;

    if (seconds === 0) {
      setShowPopup(true);
      setSeconds(null);
      return;
    }

    const timer = setTimeout(() => {
      setSeconds(seconds - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  const remove = async () => {
    await axios.delete(`/api/todos/${todo._id}`);
    reload();
  };

  const startTimer = () => {
    setSeconds(10); // ⏱ demo: 10 seconds (safe for submission)
  };

  const priorityColor = todo.action.startsWith("P1")
    ? "#ff4d4f"
    : todo.action.startsWith("P2")
    ? "#ffc857"
    : "#00ff9c";

  return (
    <>
      <div
        className="card aura-dashboard aura-animate"
        style={{
          borderLeft: `6px solid ${priorityColor}`,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <span style={{ flex: 1 }}>{todo.action}</span>

        {seconds !== null && (
          <strong>
            {Math.floor(seconds / 60)}:
            {String(seconds % 60).padStart(2, "0")}
          </strong>
        )}

        <button onClick={startTimer} title="Start Reminder">
          ⏱
        </button>
        <button onClick={remove}>Done</button>
      </div>

      {showPopup && (
        <ReminderPopup
          task={todo.action}
          onClose={() => setShowPopup(false)}
        />
      )}
    </>
  );
}
