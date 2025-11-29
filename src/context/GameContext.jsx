// src/context/GameContext.jsx
import React, { createContext, useContext, useState } from "react";

export const GameContext = createContext(); // named export

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState({
    score: 0,
    level: 1,
    timeLeft: 30,
    balloons: [],
  });

  const increaseScore = () =>
    setGameState(prev => ({ ...prev, score: prev.score + 10 }));

  const nextLevel = () =>
    setGameState(prev => ({
      ...prev,
      level: prev.level + 1,
      score: 0,
      timeLeft: 30,
      balloons: [],
    }));

  return (
    <GameContext.Provider
      value={{
        gameState,
        setGameState,
        increaseScore,
        nextLevel,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGameContext = () => useContext(GameContext);

