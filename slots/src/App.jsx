import React, { useState } from "react";
import { motion } from "framer-motion";
import "./App.css";

const SYMBOLS = ["🍒", "🍋", "🔔", "⭐", "7️⃣", "🍀"];
const BET_AMOUNT = 10;

export default function SlotMachine() {
  const [bankroll, setBankroll] = useState(100);
  const [reels, setReels] = useState(["❔", "❔", "❔"]);
  const [message, setMessage] = useState("Press Spin to play!");
  const [spinning, setSpinning] = useState(false);

  const spin = () => {
    if (bankroll < BET_AMOUNT) {
      setMessage("Not enough credits!");
      return;
    }

    setSpinning(true);
    setBankroll((b) => b - BET_AMOUNT);

    const finalReels = [];
    for (let i = 0; i < 3; i++) {
      finalReels.push(SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]);
    }

    // Animate each reel separately
    let currentReels = ["❔", "❔", "❔"];
    setReels([...currentReels]);

    const intervals = [];

    [0, 1, 2].forEach((reelIndex, i) => {
      let count = 0;
      intervals[reelIndex] = setInterval(() => {
        // Show random symbol while spinning
        currentReels[reelIndex] =
          SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
        setReels([...currentReels]);
        count++;
      }, 100);

      // Stop reel after staggered delay
      setTimeout(() => {
        clearInterval(intervals[reelIndex]);
        currentReels[reelIndex] = finalReels[reelIndex];
        setReels([...currentReels]);

        // If last reel stops → calculate winnings
        if (reelIndex === 2) {
          const winnings = calculatePayout(finalReels);
          setBankroll((b) => b + winnings);
          setMessage(
            winnings > 0
              ? `You won ${winnings} credits!`
              : "You lost!"
          );
          setSpinning(false);
        }
      }, 1000 + i * 600); // stagger stopping times
    });
  };

  const reset = () => {
    setBankroll(100);
    setMessage("Bankroll reset to 100");
    setReels(["❔", "❔", "❔"]);
  };

  return (
    <div className="app">
      <h1 className="title">🎰 Slot Machine</h1>

      <div className="slot-card">
        <div className="reels">
          {reels.map((symbol, i) => (
            <motion.div
              key={i}
              animate={{ scale: spinning ? 1.2 : 1 }}
              transition={{ duration: 0.3 }}
              className="reel"
            >
              {symbol}
            </motion.div>
          ))}
        </div>

        <div className="status">
          <p>{message}</p>
          <p className="bankroll">Bankroll: {bankroll}</p>
        </div>

        <div className="controls">
          <button onClick={spin} disabled={spinning}>
            {spinning ? "Spinning..." : "Spin"}
          </button>
          <button onClick={reset} className="reset">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

function calculatePayout([r1, r2, r3]) {
  if (r1 === "7️⃣" && r2 === "7️⃣" && r3 === "7️⃣") return 500;
  if (r1 === r2 && r2 === r3) return 100;
  if (r1 === r2 || r2 === r3 || r1 === r3) return 20;
  return 0;
}