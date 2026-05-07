import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [time, setTime] = useState(60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;

    if (running && time > 0) {
      timer = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }

    if (time === 0) {
      setRunning(false);
    }

    return () => clearInterval(timer);
  }, [running, time]);

  const resetTimer = () => {
    setTime(60);
    setRunning(false);
  };

  return (
    <div className="container">
      <h1>Countdown Timer</h1>

      <div className="time">{time}</div>

      <div className="buttons">
        <button onClick={() => setRunning(true)}>
          Start
        </button>

        <button onClick={() => setRunning(false)}>
          Pause
        </button>

        <button onClick={resetTimer}>
          Reset
        </button>
      </div>
    </div>
  );
}