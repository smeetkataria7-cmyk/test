import { useEffect, useState } from "react";
import "../styles/CelebrationSection.css";

export function CelebrationSection({ recipientName }) {
  const [fireworks, setFireworks] = useState([]);

  useEffect(() => {
    // Create fireworks continuously
    const interval = setInterval(() => {
      const newFirework = {
        id: Math.random(),
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
      };
      setFireworks((prev) => [...prev.slice(-20), newFirework]);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="celebration-container">
      {/* Fireworks */}
      <div className="fireworks-container">
        {fireworks.map((firework) => (
          <div
            key={firework.id}
            className="firework"
            style={{
              left: `${firework.left}%`,
              animationDelay: `${firework.delay}s`,
            }}
          >
            🎇
          </div>
        ))}
      </div>

      {/* Celebration content */}
      <div className="celebration-content">
        <h1 className="celebration-title">🎉</h1>
        <h2 className="celebration-message">Happy Birthday {recipientName}! 🎂</h2>

        <div className="confetti">
          {Array.from({ length: 50 }).map((_, i) => (
            <span
              key={i}
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                delay: `${Math.random() * 2}s`,
                duration: `${2 + Math.random() * 1}s`,
                emoji: ["🎉", "🎊", "🎈", "🎁", "❤️"][Math.floor(Math.random() * 5)],
              }}
            >
              {["🎉", "🎊", "🎈", "🎁", "❤️"][Math.floor(Math.random() * 5)]}
            </span>
          ))}
        </div>

        <div className="celebration-text">
          <p className="big-message">Wishing you a day filled with joy and love!</p>
          <p className="love-message">You deserve all the happiness in the world! 💕</p>
        </div>
      </div>
    </div>
  );
}
