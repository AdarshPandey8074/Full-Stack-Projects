import { useState } from "react";
import axios from "axios";

export default function Health() {
  const [activity, setActivity] = useState("gym");
  const [duration, setDuration] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);

  const submit = async () => {
    if (!duration || !weight) {
      alert("Fill all fields");
      return;
    }

    const res = await axios.post("/api/health", {
      userId: "adarsh",
      activityType: activity,
      durationMinutes: Number(duration),
      weight: Number(weight),
    });

    setResult(res.data);
  };

  const intensityEmoji = (cal) =>
    cal > 500 ? "🔥 Intense Workout" : cal > 250 ? "🙂 Moderate" : "😌 Light";

  return (
    <div className="card aura-dashboard aura-animate">
      <h2>❤️ Health Tracker</h2>

      <select value={activity} onChange={(e) => setActivity(e.target.value)}>
        <option value="gym">Gym</option>
        <option value="running">Running</option>
        <option value="swimming">Swimming</option>
        <option value="yoga">Yoga</option>
      </select>

      <input type="number" placeholder="Duration (minutes)"
        value={duration} onChange={(e) => setDuration(e.target.value)} />

      <input type="number" placeholder="Your Weight (kg)"
        value={weight} onChange={(e) => setWeight(e.target.value)} />

      <button onClick={submit}>Calculate Calories</button>

      {result && (
        <div className="card" style={{ marginTop: "15px" }}>
          <h3>🔥 Workout Summary</h3>
          <p>Activity: {result.activityType}</p>
          <p>Duration: {result.durationMinutes} minutes</p>
          <p>
            Calories Burnt:{" "}
            <strong style={{ color: "#00ff9c" }}>{result.caloriesBurnt} kcal</strong>
          </p>
          <p>{intensityEmoji(result.caloriesBurnt)}</p>
        </div>
      )}
    </div>
  );
}
