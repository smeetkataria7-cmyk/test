import { useState } from "react";
import "../styles/CakeSection.css";

export function CakeSection({ onComplete, candleCount }) {
  const [cakeBlow, setCakeBlow] = useState(false);

  const handleBlowCandles = () => {
    setCakeBlow(true);
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  return (
    <div className="cake-container">
      <div className={`cake-content ${cakeBlow ? "blown" : ""}`}>
        <p className="cake-subtitle">Make a wish...</p>

        <div className="cake-wrapper">
          <div className="cake">
            <div className="cake-tier cake-top"></div>
            <div className="cake-tier cake-middle"></div>
            <div className="cake-tier cake-bottom"></div>

            {/* Candles */}
            <div className="candles">
              {Array.from({ length: candleCount }).map((_, i) => (
                <div key={i} className={`candle candle-${i} ${cakeBlow ? "out" : ""}`}>
                  <div className={`flame ${cakeBlow ? "extinguished" : ""}`}></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <button className="blow-button" onClick={handleBlowCandles}>
          {cakeBlow ? "🎉" : "💨 Blow Candles"}
        </button>
      </div>
    </div>
  );
}
