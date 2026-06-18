import { useEffect, useState } from "react";
import "../styles/LetterSection.css";

export function LetterSection({ onComplete, letter, memories }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = (e) => {
    const element = e.target;
    const scrollPercentage =
      (element.scrollLeft / (element.scrollWidth - element.clientWidth)) * 100;
    setScrollProgress(scrollPercentage);

    // Auto-advance when scrolled to bottom
    if (scrollPercentage > 90) {
      setTimeout(() => onComplete(), 1000);
    }
  };

  return (
    <div className="letter-container">
      <div className="letter-content">
        <h2 className="letter-title">A Message For You</h2>

        <div className="letter-scroll" onScroll={handleScroll}>
          <div className="letter-paper">
            <div className="letter-text">
              {letter.split("\n").map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-bar">
            <div
              className="scroll-progress"
              style={{ width: `${scrollProgress}%` }}
            ></div>
          </div>
          <p className="scroll-hint">Scroll to continue...</p>
        </div>

        {/* Memory decorations */}
        <div className="memories-decoration">
          {memories.map((memory, i) => (
            <div key={i} className={`memory-item memory-${i}`}>
              <span className="memory-emoji">{memory.emoji}</span>
              <span className="memory-text">{memory.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
