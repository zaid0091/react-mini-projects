import { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const products = [
    "Laptop",
    "Keyboard",
    "Mouse",
    "Monitor",
    "Phone",
    "Tablet",
    "Camera",
    "Speaker"
  ];

  const [text, setText] = useState("");
  const [debouncedText, setDebouncedText] = useState("");
  const [results, setResults] = useState(products);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedText(text);
    }, 500);

    return () => clearTimeout(timer);
  }, [text]);

  useEffect(() => {
    const filtered = products.filter((item) =>
      item.toLowerCase().includes(
        debouncedText.toLowerCase()
      )
    );

    setResults(filtered);
  }, [debouncedText]);

  return (
    <div className="container">
      <h1>Search + Debounce</h1>

      <input
        type="text"
        placeholder="Search product..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <ul>
        {results.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}