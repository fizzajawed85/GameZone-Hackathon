// src/components/Navbar.jsx
import React from "react";
import { useGameContext } from "../context/GameContext";

export default function Navbar() {
  const { score, level, timeLeft } = useGameContext();

  const statClass = "px-3 py-1 border border-white rounded-md bg-black bg-opacity-30 text-white font-semibold shadow-neon-glow";

  return (
    <nav className="w-full px-6 py-4 flex justify-between items-center font-gaming 
                    bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 
                    text-white shadow-neon-glow">
      {/* Logo */}
      <div className="text-2xl font-bold tracking-wider drop-shadow-md">
        GameZone
      </div>

      {/* Stats with command-style icons */}
      <div className="flex space-x-4 text-lg items-center">
        <div className={statClass}>
          <span className="mr-1">⌘</span> Level: {level}
        </div>
        <div className={statClass}>
          <span className="mr-1">★</span> Score: {score}
        </div>
        <div className={statClass}>
          <span className="mr-1">⏱</span> {timeLeft}s
        </div>
      </div>
    </nav>
  );
}
