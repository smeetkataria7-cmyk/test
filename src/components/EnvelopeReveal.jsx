import { useEffect, useState } from "react";
import "../styles/EnvelopeReveal.css";

export function EnvelopeReveal({ onComplete, recipientName }) {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
    const timer = setTimeout(() => {
      onComplete();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="envelope-container">
      <div className={`envelope-content ${animate ? "show" : ""}`}>
        <h1 className="envelope-heading">Happy Birthday {recipientName}</h1>
        <div className="envelope-graphic">
          <div className="envelope">
            <div className="envelope-flap"></div>
            <div className="envelope-body"></div>
          </div>
        </div>
        <p className="envelope-subtitle">A special gift awaits you...</p>
      </div>
    </div>
  );
}
