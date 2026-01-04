import { useEffect } from "react";

export default function ReminderPopup({ task, onClose }) {
  useEffect(() => {
    const audio = new Audio(
      "https://actions.google.com/sounds/v1/alarms/beep_short.ogg"
    );
    audio.play();
  }, []);

  return (
    <div style={overlay}>
      <div style={popup}>
        <h2>⏰ Task Reminder</h2>
        <p style={{ margin: "10px 0", opacity: 0.9 }}>{task}</p>
        <button onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: "rgba(0,0,0,0.65)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const popup = {
  background: "#151a21",
  padding: "30px",
  borderRadius: "16px",
  textAlign: "center",
  boxShadow: "0 10px 40px rgba(0, 229, 255, 0.25)",
};
