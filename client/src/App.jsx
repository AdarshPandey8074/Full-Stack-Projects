import { useState } from "react";
import Navbar from "./components/Navbar";
import LiveClock from "./components/LiveClock";
import ListTodo from "./components/ListTodo";
import Food from "./components/Food";
import Health from "./components/Health";
import Water from "./components/Water";
import Focus from "./components/Focus";
import Study from "./components/Study";

import "./App.css";

function App() {
  const [view, setView] = useState("dashboard");

  return (
    <>
      {/* NAVBAR */}
      <Navbar setView={setView} />

      {/* GLOBAL LIVE CLOCK */}
      <div style={{ padding: "10px 20px" }}>
        <LiveClock />
      </div>

      {/* MAIN CONTENT */}
      <div style={{ padding: "20px" }}>
        {view === "dashboard" && (
          <div className="card aura-dashboard aura-animate">
            <h1>Your Habit Is Your Aura</h1>
            <p>
              Welcome to <strong>ADARSH LIFE</strong>
            </p>
          </div>
        )}

        {view === "tasks" && <ListTodo />}
        {view === "food" && <Food />}
        {view === "health" && <Health />}
        {view === "water" && <Water />}
        {view === "focus" && <Focus />}
        {view === "study" && <Study />}
      </div>
    </>
  );
}

export default App;
