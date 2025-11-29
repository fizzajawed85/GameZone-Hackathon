// src/components/Balloon.jsx
import React from "react";

export default function Balloon({ color, onClick, popped }) {
  return (
    <div
      onClick={onClick}
      className={`relative w-16 h-16 rounded-full cursor-pointer shadow-lg transition-transform ${
        popped ? "scale-0 opacity-0" : "scale-100"
      }`}
      style={{
        background: color, // gradient color
        boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
      }}
    ></div>
  );
}
