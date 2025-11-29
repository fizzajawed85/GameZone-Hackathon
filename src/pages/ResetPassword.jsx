import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();
    alert("Password reset successfully!");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#121b36] flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl space-y-6 font-gaming
        bg-gradient-to-br from-sky-300 via-gray-400 to-indigo-300">

        <h1 className="text-4xl font-extrabold text-pink-600 text-center">Reset Password</h1>

        <form onSubmit={handleReset} className="space-y-4">
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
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
            Reset Password
          </button>
        </form>

      </div>
    </div>
  );
}

