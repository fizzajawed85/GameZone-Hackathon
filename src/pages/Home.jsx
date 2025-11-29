// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar.jsx";
import { db } from "../firebase/config.js";
import { ref, get } from "firebase/database";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [lastLevel, setLastLevel] = useState(0);
  const [loading, setLoading] = useState(true);
  const [instructions, setInstructions] = useState([]);
  const navigate = useNavigate();

  // Fetch last played level from Firebase
  useEffect(() => {
    const fetchLastPlayed = async () => {
      try {
        const snapshot = await get(ref(db, "gameData/user1"));
        if (snapshot.exists()) {
          const data = snapshot.val();
          const allLevels = Object.values(data);
          const maxLevel = Math.max(...allLevels.map(l => l.level));
          setLastLevel(maxLevel);
        } else {
          setLastLevel(0);
        }
      } catch (err) {
        console.error("Error fetching last played:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchLastPlayed();
  }, []);

  // Fetch instructions from Firebase or use default
  useEffect(() => {
    const fetchInstructions = async () => {
      try {
        const snapshot = await get(ref(db, "gameInstructions"));
        if (snapshot.exists()) setInstructions(Object.values(snapshot.val()));
        else
          setInstructions([
            "Pop the balloon that has the hint above it.",
            "Each balloon has 3 chances to pop correctly.",
            "Wrong pops will reduce a life.",
            "Time limit per level is 60 seconds.",
            "Balloons move slowly, aim carefully!"
          ]);
      } catch (err) {
        console.error(err);
      }
    };
    fetchInstructions();
  }, []);

  // Navigate to a level
  const handleLevelClick = (level) => {
    navigate(`/game/level${level}`);
  };

  // Start / Continue handlers
  const handleStart = () => handleLevelClick(1);
  const handleContinue = () => {
    if (lastLevel >= 1 && lastLevel <= 10) handleLevelClick(lastLevel);
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center text-white bg-[#121b36]">
        Loading...
      </div>
    );

  return (
    <div className="min-h-screen bg-[#121b36] text-white font-gaming flex flex-col">
      <Navbar />

      <div className="flex flex-col items-center mt-16 px-4 md:px-20">
        <h1 className="text-4xl font-bold text-center mb-2">🎈 Balloon Pop Game 🎈</h1>
        <p className="text-lg text-gray-300 text-center mb-8">
          Test your speed and accuracy across 10 fun levels!
        </p>

        {/* Level buttons in 2 rows */}
        <div className="grid grid-cols-5 gap-4 mb-4 w-full max-w-4xl">
          {Array.from({ length: 5 }, (_, i) => (
            <button
              key={i}
              onClick={() => handleLevelClick(i + 1)}
              className="px-4 py-3 font-bold rounded-xl text-white shadow-lg 
                bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-400 hover:scale-105 transition"
            >
              Level {i + 1}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-5 gap-4 mb-8 w-full max-w-4xl">
          {Array.from({ length: 5 }, (_, i) => (
            <button
              key={i + 5}
              onClick={() => handleLevelClick(i + 6)}
              className="px-4 py-3 font-bold rounded-xl text-white shadow-lg 
                bg-gradient-to-r from-pink-500 via-yellow-400 to-cyan-400 hover:scale-105 transition"
            >
              Level {i + 6}
            </button>
          ))}
        </div>

        {/* Start / Continue buttons */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <button
            onClick={handleStart}
            className="px-6 py-3 font-bold rounded-xl text-white shadow-lg 
              bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-400 hover:scale-105 transition"
          >
            Start New Game
          </button>

          {lastLevel > 0 && lastLevel <= 10 && (
            <button
              onClick={handleContinue}
              className="px-6 py-3 font-bold rounded-xl text-white shadow-lg 
                bg-gradient-to-r from-yellow-400 via-pink-500 to-cyan-400 hover:scale-105 transition"
            >
              Continue Level {lastLevel}
            </button>
          )}
        </div>

        {/* Divider */}
        <div className="w-full max-w-4xl h-[2px] bg-gray-700 mb-6"></div>

        {/* Instructions */}
        <div className="w-full max-w-4xl text-left space-y-2 mb-12">
          {instructions.map((inst, i) => (
            <p key={i} className="text-gray-300 text-base">
              {i + 1}. {inst}
            </p>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full py-4 bg-gradient-to-r from-sky-400 to-gray-400 text-black text-center font-bold">
        Balloon Pop Game © 2025
      </footer>
    </div>
  );
}
