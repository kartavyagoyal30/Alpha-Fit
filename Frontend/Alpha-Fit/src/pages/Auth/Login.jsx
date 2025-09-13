import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";
import axios from "axios";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from "../../context/userContext";
import { validateEmail } from "../../utils/helper";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }
    if (!password) {
      toast.error("Please enter your password");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:8000/api/auth/login", {
        email,
        password,
      });
      const { token } = response.data;

      if (token) {
        localStorage.setItem("token", token);
        updateUser(response.data);
        toast.success("Login successful!");
        navigate("/user/dashboard");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-rose-100 via-white to-cyan-100 p-4 animate-gradient-xy">
      <style>
        {`
          @keyframes gradient-xy {
            0%, 100% { background-size: 400% 400%; background-position: 0% 50%; }
            50% { background-size: 400% 400%; background-position: 100% 50%; }
          }
          .animate-gradient-xy { animation: gradient-xy 15s ease infinite; }
          .form-container { animation: fadeIn 1s ease-out; }
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
      <div className="w-full max-w-md form-container">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Welcome Back
          </h1>
          <p className="mt-3 text-base text-gray-600">
            Login to continue your fitness journey
          </p>
        </div>

        <div className="rounded-2xl bg-white/60 backdrop-blur-xl shadow-2xl ring-1 ring-black/5 p-6 sm:p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* Floating Label Email Input */}
            <div className="relative">
              <input
                id="email"
                type="email"
                className="block px-3.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-white/80 rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-rose-500 peer"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label
                htmlFor="email"
                className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-rose-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-3"
              >
                Email Address
              </label>
            </div>

            {/* Floating Label Password Input */}
            <div className="relative">
              <input
                id="password"
                type={showPw ? "text" : "password"}
                className="block px-3.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-white/80 rounded-lg border border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-rose-500 peer"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label
                htmlFor="password"
                className="absolute text-sm text-gray-500 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white px-2 peer-focus:px-2 peer-focus:text-rose-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 start-3"
              >
                Password
              </label>
              <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition-colors"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? "🙈" : "👁️"}
                </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3.5 text-white font-bold rounded-full bg-gradient-to-r from-red-500 to-rose-600 shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-sm text-slate-800 text-center">
              Don't have an account?{" "}
              <Link
                className="font-medium text-red-600 hover:text-red-700 hover:underline"
                to="/signup"
              >
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
