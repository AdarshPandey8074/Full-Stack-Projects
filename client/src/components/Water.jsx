import { useState } from "react";
import axios from "axios";

export default function Water() {
  const DAILY_GOAL = 3000;
  const [amount, setAmount] = useState("");
  const [total, setTotal] = useState(0);
  const [logs, setLogs] = useState([]);

  const addWater = async () => {
    const value = Number(amount);
    if (!value || value <= 0) {
      alert("Enter valid amount");
      return;
    }

    await axios.post("/api/water", {
      userId: "adarsh",
      amountML: value,
    });

    setTotal((prev) => prev + value);
    setLogs((prev) => [
      ...prev,
      { amount: value, time: new Date().toLocaleTimeString() },
    ]);
    setAmount("");
  };

  const percent = Math.min((total / DAILY_GOAL) * 100, 100);

  return (
    <div className="card aura-dashboard aura-animate">
      <h2>💧 Water Tracker</h2>

      <div style={barContainer}>
        <div style={{ ...barFill, width: `${percent}%` }} />
      </div>

      <p>
        Consumed: <strong style={{ color: "#00ff9c" }}>{total} ml</strong>
      </p>

      {total >= DAILY_GOAL && (
        <p style={{ color: "#00ff9c", fontWeight: 600 }}>
          🎉 Daily Goal Achieved! Stay Hydrated!
        </p>
      )}

      <input
        type="number"
        placeholder="Enter water (ml)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={addWater}>Add Water</button>

      {logs.length > 0 && (
        <div style={{ marginTop: "15px" }}>
          <h4>📝 Intake Log</h4>
          {logs.map((log, i) => (
            <p key={i}>
              💧 {log.amount} ml at {log.time}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

const barContainer = {
  width: "100%",
  height: "12px",
  background: "#0b0f14",
  borderRadius: "8px",
  margin: "10px 0",
};

const barFill = {
  height: "100%",
  background: "linear-gradient(90deg, #00e5ff, #00ff9c)",
  borderRadius: "8px",
  transition: "width 0.3s ease",
};
