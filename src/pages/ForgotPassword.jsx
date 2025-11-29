import { useState } from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Password reset link sent to ${email}`);
  };

  return (
    <div className="min-h-screen bg-[#121b36] flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-2xl space-y-6 font-gaming
        bg-gradient-to-br from-sky-300 via-gray-400 to-indigo-300">

        <h1 className="text-4xl font-extrabold text-pink-600 text-center">Forgot Password</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
            required
          />

          <button
            type="submit"
            className="w-full py-2 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-lg transition"
          >
            Send Reset Link
          </button>
        </form>

        <Link
          to="/login"
          className="text-blue-600 font-bold hover:text-pink-500 text-sm block text-center transition"
        >
          Back to Login
        </Link>
      </div>
    </div>
  );
}
