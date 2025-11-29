// src/components/ProgressBar.jsx
import React from "react";

export default function ProgressBar({ progress }) {
  return (
    <div className="w-full bg-gray-800 rounded-full h-4 mt-2">
      <div
        className="h-4 rounded-full bg-gaming-blue transition-all duration-300"
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
}
