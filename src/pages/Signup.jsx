import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();
    login({ email }); // direct login after signup
    navigate("/home");
  };

  return (
    <div className="min-h-screen bg-[#121b36] flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl space-y-6 font-gaming
        bg-gradient-to-br from-sky-300 via-gray-400 to-indigo-300">

        <h1 className="text-4xl font-extrabold text-pink-600 text-center">Create Account</h1>

        <form onSubmit={handleSignup} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full pr-10 pl-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
            />
            <span
              className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-700 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-lg transition"
          >
            Signup
          </button>
        </form>

        <div className="flex flex-col items-center space-y-2 text-sm">
          <div className="text-gray-700">
            Already have an account? <Link to="/login" className="text-blue-600 font-bold hover:text-pink-500 transition">Login</Link>
          </div>
        </div>

      </div>
    </div>
  );
}
