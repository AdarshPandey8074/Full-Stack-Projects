import { useEffect, useState } from "react";

export default function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        fontSize: "16px",
        opacity: 0.85,
        letterSpacing: "1px",
        display: "flex",
        alignItems: "center",
        gap: "6px",
      }}
    >
      <span>⏰</span>
      <span>{time.toLocaleTimeString()}</span>
    </div>
  );
}
