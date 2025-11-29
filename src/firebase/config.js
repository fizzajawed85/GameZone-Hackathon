import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD2QHzoAhRIrmjMd_NwOyLLKeayjBsmHyg",
  authDomain: "hackathon-5ab13.firebaseapp.com",
  projectId: "hackathon-5ab13",
  storageBucket: "hackathon-5ab13.firebasestorage.app",
  messagingSenderId: "555117989502",
  appId: "1:555117989502:web:3193817b71087ccb1bd22f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Auth & Database
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider(); // ⬅ Google provider
export const db = getDatabase(app);

export default app;
