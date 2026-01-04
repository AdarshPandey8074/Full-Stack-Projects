export default function Navbar({ setView }) {
  return (
    <div style={nav}>
      {/* BRAND */}
      <div style={brand}>
        <span style={logo}>⚡</span>
        <h2 style={{ margin: 0, letterSpacing: "2px" }}>ADARSH LIFE</h2>
      </div>

      {/* NAV LINKS */}
      <div style={links}>
        <button style={btn} onClick={() => setView("dashboard")}>Dashboard</button>
        <button style={btn} onClick={() => setView("tasks")}>Tasks</button>
        <button style={btn} onClick={() => setView("food")}>Food</button>
        <button style={btn} onClick={() => setView("health")}>Health</button>
        <button style={btn} onClick={() => setView("water")}>Water</button>
        <button style={btn} onClick={() => setView("focus")}>Focus</button>
        <button style={btn} onClick={() => setView("study")}>Study</button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const nav = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "14px 20px",
  background: "linear-gradient(90deg, #151a21, #0b0f14)",
  position: "sticky",
  top: 0,
  zIndex: 100,
  boxShadow: "0 6px 25px rgba(0, 229, 255, 0.15)",
};

const brand = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
};

const logo = {
  fontSize: "22px",
  color: "#00e5ff",
};

const links = {
  display: "flex",
  gap: "10px",
  flexWrap: "wrap",
};

const btn = {
  background: "transparent",
  border: "1px solid #00e5ff",
  color: "#e5e7eb",
  padding: "6px 12px",
  borderRadius: "999px",
  cursor: "pointer",
  fontWeight: 600,
  letterSpacing: "0.5px",
  transition: "all 0.2s ease",
};
