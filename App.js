import React, { useState } from "react";
import { motion } from "framer-motion";
import "./App.css"; // import our CSS

export default function CoinTossGame() {
  const [choice, setChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");
  const [flipping, setFlipping] = useState(false);

  const tossCoin = (userChoice) => {
    setChoice(userChoice);
    setFlipping(true);
    setResult(null);
    setMessage("");

    setTimeout(() => {
      const outcomes = ["Head", "Tail"];
      const tossResult = outcomes[Math.floor(Math.random() * outcomes.length)];
      setResult(tossResult);

      if (userChoice === tossResult) {
        setMessage("🎉 neire ✅");
      } else {
        setMessage("😅 yadre2 ❌");
      }
      setFlipping(false);
    }, 2000);
  };

  return (
    <div className="app-container">
      <div className="card">
        <h1>🪙 Coin Toss Game</h1>

        <div className="buttons">
          <button onClick={() => tossCoin("Head")} disabled={flipping}>
            Head
          </button>
          <button onClick={() => tossCoin("Tail")} disabled={flipping}>
            Tail
          </button>
        </div>

        <div className="coin-area">
          {flipping && (
            <motion.div
              className="coin"
              animate={{ rotateY: [0, 180, 360, 540, 720] }}
              transition={{ duration: 2, ease: "easeInOut" }}
            >
              🪙
            </motion.div>
          )}
        </div>

        {result && (
          <div className="result-box">
            <p>
              Toss Result: <b>{result}</b>
            </p>
            <p className="message">{message}</p>
          </div>
        )}
      </div>
    </div>
  );
}
