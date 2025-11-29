import React, { useEffect, useState, useRef, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar.jsx";
import Balloon from "../../components/Balloon.jsx";
import Timer from "../../components/Timer.jsx";
import { GameContext } from "../../context/GameContext.jsx";
import { auth, db } from "../../firebase/config.js";
import { ref, set } from "firebase/database";

export default function LevelTwo() {
  const navigate = useNavigate();
  const { score, increaseScore } = useContext(GameContext);
  const [balloons, setBalloons] = useState([]);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(9); // 9 seconds
  const [targetOrder, setTargetOrder] = useState([]);
  const [currentTargetIndex, setCurrentTargetIndex] = useState(0);
  const [message, setMessage] = useState("");
  const [messageColor, setMessageColor] = useState("green");
  const [gameOver, setGameOver] = useState(false);
  const [stars, setStars] = useState(0);

  const containerRef = useRef(null);

  const gradients = [
    "linear-gradient(145deg, #ff6a00, #ee0979)",
    "linear-gradient(145deg, #11998e, #38ef7d)",
    "linear-gradient(145deg, #fc5c7d, #6a82fb)",
    "linear-gradient(145deg, #f7971e, #ffd200)",
    "linear-gradient(145deg, #0f0c29, #302b63, #24243e)",
    "linear-gradient(145deg, #ff512f, #dd2476)",
    "linear-gradient(145deg, #00c6ff, #0072ff)",
    "linear-gradient(145deg, #ff4b1f, #ff9068)",
    "linear-gradient(145deg, #8360c3, #2ebf91)",
    "linear-gradient(145deg, #f12711, #f5af19)"
  ];

  // Initialize balloons
  useEffect(() => {
    const totalBalloons = 25;
    const initialBalloons = Array.from({ length: totalBalloons }).map((_, i) => ({
      color: gradients[i % gradients.length],
      popped: false,
      x: Math.random(),
      y: Math.random(),
      dx: (Math.random() - 0.5) * 0.002, // speed slightly increased
      dy: (Math.random() - 0.5) * 0.002, // speed slightly increased
      size: 50,
      attempts: 3
    }));
    setBalloons(initialBalloons);

    const targetIndices = [];
    while (targetIndices.length < 10) {
      const rand = Math.floor(Math.random() * totalBalloons);
      if (!targetIndices.includes(rand)) targetIndices.push(rand);
    }
    setTargetOrder(targetIndices);
  }, []);

  // Balloon animation
  useEffect(() => {
    const animate = () => {
      if (!containerRef.current) return;
      const { width, height } = containerRef.current.getBoundingClientRect();

      setBalloons(prev =>
        prev.map(b => {
          if (b.popped) return b;
          let nx = b.x + b.dx;
          let ny = b.y + b.dy;

          if (nx < 0) { nx = 0; b.dx *= -1; }
          if (nx > 1 - b.size / width) { nx = 1 - b.size / width; b.dx *= -1; }
          if (ny < 0) { ny = 0; b.dy *= -1; }
          if (ny > 1 - b.size / height) { ny = 1 - b.size / height; b.dy *= -1; }

          return { ...b, x: nx, y: ny };
        })
      );

      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  // Timer countdown
  useEffect(() => {
    if (timeLeft <= 0) {
      setGameOver(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const handlePop = index => {
    setBalloons(prev => {
      const newBalloons = [...prev];
      const balloon = newBalloons[index];
      if (balloon.popped) return newBalloons;

      if (index === targetOrder[currentTargetIndex]) {
        balloon.popped = true;
        increaseScore();
        setCurrentTargetIndex(prev => prev + 1);
        setMessage("Excellent!");
        setMessageColor("green");
      } else {
        balloon.popped = true;
        balloon.attempts -= 1;
        setLives(prev => prev - 1);
        setMessage("Opps!");
        setMessageColor("red");
      }

      // message disappears after 1 second
      setTimeout(() => setMessage(""), 1000);
      return newBalloons;
    });
  };

  // Check for game over
  useEffect(() => {
    if (lives <= 0 || currentTargetIndex >= 10) setGameOver(true);
  }, [lives, currentTargetIndex]);

  // Stars calculation
  const calculateStars = score => {
    if (score >= 90) return 5;
    if (score >= 70) return 4;
    if (score >= 50) return 3;
    if (score >= 30) return 2;
    if (score > 0) return 1;
    return 0;
  };

  // Save performance once
  useEffect(() => {
    if (!gameOver) return;
    const savePerformance = async () => {
      if (!auth.currentUser) return;
      const userId = auth.currentUser.uid;
      const earnedStars = calculateStars(score);
      const performanceRef = ref(db, `users/${userId}/levelTwo`); // updated
      try {
        await set(performanceRef, { score, stars: earnedStars });
        setStars(earnedStars);
      } catch (err) {
        console.error("Error saving performance:", err);
      }
    };
    savePerformance();
  }, [gameOver, score]);

  if (gameOver) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-[#0a0a0a] font-gaming">
        <h1 className="text-3xl font-bold mb-4">
          {currentTargetIndex >= 10 ? "🎉 Level Complete!" : "Game Over!"}
        </h1>
        <p className="text-xl mb-2">Your score: {score}</p>
        <div className="flex space-x-1 mb-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={`text-yellow-400 text-2xl ${i < stars ? "★" : "☆"}`}>
              ★
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          <button
            className="mt-6 px-6 py-3 bg-pink-500 rounded-lg hover:bg-pink-600 transition"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
          <button
            className="mt-6 px-6 py-3 bg-cyan-500 rounded-lg hover:bg-cyan-600 transition"
            onClick={() => navigate("/home")}
          >
            Go to Level 3
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-gaming flex flex-col items-center">
      <Navbar />

      {/* Score, Lives, Timer */}
      <div className="flex justify-between items-center w-full max-w-4xl mt-6 p-4 bg-[#11111180] backdrop-blur-md rounded-xl shadow-neon text-white">
        <div className="text-lg font-bold text-cyan-400">Score: {score}</div>
        <div className="text-lg font-bold text-pink-500">Lives: {lives}</div>
        <Timer timeLeft={timeLeft} totalTime={9} />
      </div>

      {/* Game card */}
      <div
        ref={containerRef}
        className="relative w-full max-w-5xl h-[60vh] mt-6 rounded-3xl bg-[#11111160] backdrop-blur-lg border border-cyan-500 shadow-neon flex items-center justify-center overflow-hidden"
      >
        {balloons.map((b, i) => (
          <div
            key={i}
            className="absolute cursor-pointer"
            style={{
              left: `${b.x * 100}%`,
              top: `${b.y * 100}%`,
              width: `${b.size}px`,
              height: `${b.size}px`,
              transform: "translate(-50%, -50%)",
              zIndex: b.popped ? 0 : 10
            }}
            onClick={() => handlePop(i)}
          >
            <Balloon color={b.color} popped={b.popped} />
            {i === targetOrder[currentTargetIndex] && !b.popped && (
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-yellow-300 font-bold text-sm animate-pulse z-20">
                POP
              </div>
            )}
            {b.popped && message && (
              <div
                className={`absolute -top-6 left-1/2 -translate-x-1/2 font-bold text-sm z-20 ${
                  messageColor === "green" ? "text-green-400" : "text-red-500"
                } animate-pulse`}
              >
                {message}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
