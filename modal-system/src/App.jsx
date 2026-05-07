import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="container">
      <h1>Modal Popup System</h1>

      <button onClick={() => setOpen(true)}>
        Open Modal
      </button>

      {open && (
        <div
          className="overlay"
          onClick={() => setOpen(false)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setOpen(false)}
            >
              ✖
            </button>

            <h2>Welcome</h2>
            <p>This is a React modal popup.</p>

            <button onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}