import { useState } from "react";
import "../styles/PasswordScreen.css";

export function PasswordScreen({ onUnlock, polaroidImage }) {
  const [input, setInput] = useState("");
  const correctPassword = "010101";

  const handleKeyPress = (num) => {
    const newInput = input + num;
    setInput(newInput);

    if (newInput === correctPassword) {
      setTimeout(() => onUnlock(), 300);
    }
  };

  const handleBackspace = () => {
    setInput(input.slice(0, -1));
  };

  const handleClear = () => {
    setInput("");
  };

  return (
    <div className="password-container">
      <div className="password-content">
        {/* Polaroid Section */}
        <div className="polaroid-wrapper">
          <div className="polaroid">
            <img src={polaroidImage} alt="Birthday person" />
            <div className="polaroid-label">Happy Birthday</div>
          </div>
        </div>

        {/* Keypad Section */}
        <div className="keypad-wrapper">
          <div className="password-display">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="password-dot">
                {input[i] ? "●" : "○"}
              </span>
            ))}
          </div>

          <div className="keypad">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
              <button
                key={num}
                className="key-button"
                onClick={() => handleKeyPress(num)}
              >
                {num}
              </button>
            ))}
            <button className="key-button key-0" onClick={() => handleKeyPress(0)}>
              0
            </button>
            <button className="key-button key-action" onClick={handleBackspace}>
              ← Back
            </button>
            <button className="key-button key-action" onClick={handleClear}>
              Clear
            </button>
          </div>

          <p className="hint">Enter the date (DD/MM/YY)</p>
        </div>
      </div>
    </div>
  );
}
