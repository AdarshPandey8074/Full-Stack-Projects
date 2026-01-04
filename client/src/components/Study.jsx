import { useEffect, useState } from "react";
import ReminderPopup from "./ReminderPopup";

export default function Study() {
  const [subject, setSubject] = useState("");
  const [task, setTask] = useState("");
  const [minutes, setMinutes] = useState("");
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

  const startStudy = () => {
    if (!subject || !task || !minutes) {
      alert("Please fill all fields");
      return;
    }

    setSeconds(Number(minutes) * 60);
    setRunning(true);
    setDone(false);
  };

  const pause = () => setRunning(false);
  const resume = () => setRunning(true);

  const reset = () => {
    setRunning(false);
    setSeconds(null);
    setDone(false);
    setSubject("");
    setTask("");
    setMinutes("");
  };

  return (
    <div className="card aura-study aura-animate" style={{ textAlign: "center" }}>
      <h2>📚 Study Mode</h2>

      {/* Inputs */}
      {seconds === null && (
        <>
          <input
            placeholder="Subject (e.g. DSA, DBMS)"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />

          <input
            placeholder="Study Task (e.g. Trees Revision)"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <input
            type="number"
            placeholder="Time (minutes)"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />

          <button onClick={startStudy}>Start Study</button>
        </>
      )}

      {/* Timer */}
      {seconds !== null && (
        <>
          <p>
            <strong>{subject}</strong> — {task}
          </p>

          <h1 style={{ fontSize: "48px" }}>
            {Math.floor(seconds / 60)}:
            {String(seconds % 60).padStart(2, "0")}
          </h1>

          {!running ? (
            <button onClick={resume}>Resume</button>
          ) : (
            <button onClick={pause}>Pause</button>
          )}

          <button onClick={reset}>Reset</button>
        </>
      )}

      {/* Completion Popup */}
      {done && (
        <ReminderPopup
          task={`Study session completed: ${subject} - ${task}`}
          onClose={() => setDone(false)}
        />
      )}
    </div>
  );
}
