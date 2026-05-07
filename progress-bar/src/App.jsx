import { useState } from "react";
import "./App.css";

export default function App() {
  const [progress, setProgress] = useState(40);

  const getStatusColor = () => {
    if (progress < 30) return "red";
    if (progress < 70) return "orange";
    return "green";
  };

  return (
    <div className="container">
      <h1>Progress Bar</h1>

      <input
        type="range"
        min="0"
        max="100"
        value={progress}
        onChange={(e) =>
          setProgress(Number(e.target.value))
        }
      />

      <div className="bar">
        <div
          className="fill"
          style={{
            width: `${progress}%`,
            background: getStatusColor()
          }}
        ></div>
      </div>

      <p>{progress}% Complete</p>
    </div>
  );
}