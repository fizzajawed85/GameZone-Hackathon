// src/utils/pushData.js
import { db } from "../firebase/config.js";   // ← Node requires .js
import { ref, push } from "firebase/database";
import sampleData from "../data/sampleGameData.js"; // ← default export with .js

// Push a single level record
const pushGameData = (data) => {
  const gameRef = ref(db, `gameData/${data.userId}`);
  push(gameRef, data)
    .then(() => console.log(`Level ${data.level} pushed for ${data.userId}`))
    .catch(err => console.error("Error pushing data:", err));
};

// Push all sample data
sampleData.forEach(d => pushGameData(d));

console.log("All sample data push initiated!");
