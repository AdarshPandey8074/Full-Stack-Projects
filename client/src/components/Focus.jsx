import { useEffect, useState } from "react";
import ReminderPopup from "./ReminderPopup";

export default function Focus() {
  const [task, setTask] = useState("");
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(null);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);

  // Countdown logic
  useEffect(() => {
    if (!running || seconds === null) return;

    if (seconds === 0) {
      setRunning(false);
      setDone(true);
      return;
    }

    const timer = setTimeout(() => {
      setSeconds(seconds - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds, running]);

  const start = () => {
    if (!task) {
      alert("Enter task name");
      return;
    }
    setSeconds(minutes * 60);
    setRunning(true);
    setDone(false);
  };

  const pause = () => setRunning(false);
  const resume = () => setRunning(true);

  const reset = () => {
    setRunning(false);
    setSeconds(null);
    setDone(false);
  };

  return (
    <div className="card aura-focus aura-animate" style={{ textAlign: "center" }}>
      <h1>🎯 Focus Mode</h1>

      <input
        placeholder="What are you focusing on?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <select onChange={(e) => setMinutes(Number(e.target.value))}>
        <option value={25}>25 min (Pomodoro)</option>
        <option value={45}>45 min (Deep Focus)</option>
        <option value={60}>60 min (Ultra Focus)</option>
      </select>

      {seconds === null && (
        <button onClick={start}>Start Focus</button>
      )}

      {seconds !== null && (
        <>
          <h2 style={{ fontSize: "48px" }}>
            {Math.floor(seconds / 60)}:
            {String(seconds % 60).padStart(2, "0")}
          </h2>

          {!running ? (
            <button onClick={resume}>Resume</button>
          ) : (
            <button onClick={pause}>Pause</button>
          )}

          <button onClick={reset}>Reset</button>
        </>
      )}

      {done && (
        <ReminderPopup
          task={`Focus session completed: ${task}`}
          onClose={() => setDone(false)}
        />
      )}
    </div>
  );
}
