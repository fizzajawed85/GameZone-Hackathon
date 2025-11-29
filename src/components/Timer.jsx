// src/components/Timer.jsx
import React from "react";

export default function Timer({ timeLeft, totalTime = 60 }) {
  const progress = (timeLeft / totalTime) * 100;

  return (
    <div className="w-32 h-8 bg-[#11111180] rounded-full border border-cyan-400 overflow-hidden shadow-neon flex items-center justify-center">
      <div
        className="h-full bg-cyan-400 transition-all duration-500"
        style={{ width: `${progress}%` }}
      ></div>
      <span className="absolute text-white font-bold text-sm">{timeLeft}s</span>
    </div>
  );
}
