// src/components/SummaryCard.jsx
import React from "react";

export default function SummaryCard({ score, onNextLevel }) {
  return (
    <div className="bg-gaming-black text-gaming-yellow p-6 rounded-xl shadow-2xl flex flex-col items-center font-gaming space-y-4">
      <h2 className="text-2xl font-bold">Level Complete!</h2>
      <p>Your Score: {score}</p>
      <button
        onClick={onNextLevel}
        className="bg-gaming-blue text-black px-6 py-2 rounded font-bold hover:bg-gaming-pink transition"
      >
        Next Level
      </button>
    </div>
  );
}
