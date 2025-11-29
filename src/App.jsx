// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import { GameProvider } from "./context/GameContext.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

// Auth Pages
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";

// Game Pages
import Home from "./pages/Home.jsx";
import LevelOne from "./pages/games/LevelOne.jsx";
import LevelTwo from "./pages/games/LevelTwo.jsx";
import LevelThree from "./pages/games/LevelThree.jsx";
import LevelFour from "./pages/games/LevelFour.jsx";
import LevelFive from "./pages/games/LevelFive.jsx";
import LevelSix from "./pages/games/LevelSix.jsx";
import LevelSeven from "./pages/games/LevelSeven.jsx";
import LevelEight from "./pages/games/LevelEight.jsx";
import LevelNine from "./pages/games/LevelNine.jsx";
import LevelTen from "./pages/games/LevelTen.jsx";

// Redirect logged-in users from "/" or "/login" to "/home"
function AuthRedirect({ children }) {
  const { user } = useAuth();
  return user ? <Navigate to="/home" replace /> : children;
}

export default function App() {
  return (
    <AuthProvider>
      <GameProvider>
        <BrowserRouter>
          <Routes>
            {/* Auth Routes */}
            <Route
              path="/"
              element={
                <AuthRedirect>
                  <Login />
                </AuthRedirect>
              }
            />
            <Route
              path="/login"
              element={
                <AuthRedirect>
                  <Login />
                </AuthRedirect>
              }
            />
            <Route path="/signup" element={<Signup />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/reset-password" element={<ResetPassword />} />

            {/* Protected Game Routes */}
            <Route
              path="/home"
              element={
                <ProtectedRoute>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route path="/game/level1" element={<ProtectedRoute><LevelOne /></ProtectedRoute>} />
            <Route path="/game/level2" element={<ProtectedRoute><LevelTwo /></ProtectedRoute>} />
            <Route path="/game/level3" element={<ProtectedRoute><LevelThree /></ProtectedRoute>} />
            <Route path="/game/level4" element={<ProtectedRoute><LevelFour /></ProtectedRoute>} />
            <Route path="/game/level5" element={<ProtectedRoute><LevelFive /></ProtectedRoute>} />
            <Route path="/game/level6" element={<ProtectedRoute><LevelSix /></ProtectedRoute>} />
            <Route path="/game/level7" element={<ProtectedRoute><LevelSeven /></ProtectedRoute>} />
            <Route path="/game/level8" element={<ProtectedRoute><LevelEight /></ProtectedRoute>} />
            <Route path="/game/level9" element={<ProtectedRoute><LevelNine /></ProtectedRoute>} />
            <Route path="/game/level10" element={<ProtectedRoute><LevelTen /></ProtectedRoute>} />

            {/* Fallback for unknown routes */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </GameProvider>
    </AuthProvider>
  );
}
