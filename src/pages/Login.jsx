import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const { login, loginWithGoogle } = useAuth(); // add loginWithGoogle from context
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // normal login
  const handleLogin = (e) => {
    e.preventDefault();
    login({ email }); // use context login
    navigate("/home");
  };

  // Google login
  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle(); // calls Firebase Google popup
      navigate("/home");
    } catch (err) {
      console.error("Google login failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#121b36] flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl space-y-6 font-gaming
        bg-gradient-to-br from-sky-300 via-gray-400 to-indigo-300">

        <h1 className="text-4xl font-extrabold text-pink-600 text-center">Welcome Back</h1>

        {/* Google login */}
        <button
          onClick={handleGoogleLogin}
          className="flex items-center justify-center w-full py-2 px-4 bg-white rounded-lg font-medium shadow hover:shadow-md transition"
        >
          <svg className="w-5 h-5 mr-2" viewBox="0 0 533.5 544.3">
            <path fill="#4285F4" d="M533.5 278.4c0-18.2-1.5-36-4.4-53.1H272v100.6h147.1c-6.3 34-25.5 62.8-54.3 82l87.4 68.1c50.8-46.9 80.3-115.6 80.3-197.6z"/>
            <path fill="#34A853" d="M272 544.3c73.7 0 135.5-24.4 180.7-66.2l-87.4-68.1c-24.2 16.2-55 25.7-93.3 25.7-71.7 0-132.5-48.4-154.2-113.6l-90.7 70.2C71 468.6 165.1 544.3 272 544.3z"/>
            <path fill="#FBBC05" d="M117.8 313.1c-5.7-16.8-9-34.7-9-53.1s3.3-36.3 9-53.1l-90.7-70.2C6.7 195.3 0 236.4 0 272s6.7 76.7 27.1 135.3l90.7-70.2z"/>
            <path fill="#EA4335" d="M272 107.6c39.9 0 75.6 13.7 103.8 40.6l77.8-77.8C407.6 25.3 345.8 0 272 0 165.1 0 71 75.7 27.1 195.3l90.7 70.2C139.5 156 200.3 107.6 272 107.6z"/>
          </svg>
          Continue with Google
        </button>

        <div className="text-center text-gray-700 font-semibold">or</div>

        <form onSubmit={handleLogin} className="space-y-4">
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

          <button type="submit" className="w-full py-2 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-lg transition">
            Login
          </button>
        </form>

        <div className="flex flex-col items-center space-y-2 text-sm">
          <div className="text-gray-700">
            Don’t have an account? <Link to="/signup" className="text-blue-600 font-bold hover:text-pink-500 transition">Sign Up</Link>
          </div>
          <Link to="/forgot-password" className="text-blue-600 font-bold hover:text-pink-500 transition">Forgot Password?</Link>
        </div>

      </div>
    </div>
  );
}
