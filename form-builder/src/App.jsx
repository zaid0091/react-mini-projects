import { useState } from "react";
import "./App.css";

export default function App() {
  const [fields, setFields] = useState([]);

  const addField = (type) => {
    const newField = {
      id: Date.now(),
      type: type,
      value: ""
    };

    setFields([...fields, newField]);
  };

  const updateField = (id, value) => {
    const updated = fields.map((field) =>
      field.id === id
        ? { ...field, value }
        : field
    );

    setFields(updated);
  };

  const removeField = (id) => {
    const filtered = fields.filter(
      (field) => field.id !== id
    );

    setFields(filtered);
  };

  return (
    <div className="container">
      <h1>Form Builder</h1>

      <div className="top-buttons">
        <button onClick={() => addField("text")}>
          Add Text
        </button>

        <button onClick={() => addField("email")}>
          Add Email
        </button>

        <button onClick={() => addField("password")}>
          Add Password
        </button>
      </div>

      <div className="form-area">
        {fields.map((field) => (
          <div className="field-row" key={field.id}>
            <input
              type={field.type}
              placeholder={`Enter ${field.type}`}
              value={field.value}
              onChange={(e) =>
                updateField(
                  field.id,
                  e.target.value
                )
              }
            />

            <button
              onClick={() =>
                removeField(field.id)
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}