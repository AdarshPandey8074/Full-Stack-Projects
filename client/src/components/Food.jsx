import { useState } from "react";
import axios from "axios";

export default function Food() {
  const [data, setData] = useState({ age: "", weight: "", height: "" });
  const [result, setResult] = useState(null);

  const submit = async () => {
    const { age, weight, height } = data;

    if (!age || !weight || !height) {
      alert("Please fill all fields");
      return;
    }

    const res = await axios.post("/api/food", {
      userId: "adarsh",
      age: Number(age),
      weight: Number(weight),
      height: Number(height),
    });

    setResult(res.data);
  };

  const getStatus = (bmi) => {
    if (bmi < 18.5) return { label: "Underweight", color: "#ffc857", tip: "Increase calorie intake" };
    if (bmi < 25) return { label: "Normal", color: "#00ff9c", tip: "Maintain your routine" };
    return { label: "Overweight", color: "#ff4d4f", tip: "Focus on cardio & diet" };
  };

  return (
    <div className="card aura-dashboard aura-animate">
      <h2>🍎 Food & BMI Tracker</h2>

      <input placeholder="Age" type="number"
        onChange={(e) => setData({ ...data, age: e.target.value })} />

      <input placeholder="Weight (kg)" type="number"
        onChange={(e) => setData({ ...data, weight: e.target.value })} />

      <input placeholder="Height (m)" type="number" step="0.01"
        onChange={(e) => setData({ ...data, height: e.target.value })} />

      <button onClick={submit}>Calculate BMI</button>

      {result && (() => {
        const status = getStatus(result.bmi);
        return (
          <div className="card" style={{ marginTop: "15px" }}>
            <h3>📊 BMI Result</h3>
            <p>BMI: <strong>{result.bmi}</strong></p>
            <p>Status: <strong style={{ color: status.color }}>{status.label}</strong></p>
            <p>💡 Tip: {status.tip}</p>
          </div>
        );
      })()}
    </div>
  );
}
