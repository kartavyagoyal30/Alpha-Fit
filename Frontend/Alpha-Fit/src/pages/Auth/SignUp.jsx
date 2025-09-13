import React, { useState, useMemo, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ProfilePhotoSelector from "../../components/inputs/ProfilePhotoSelector";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import toast from "react-hot-toast";
import { UserContext } from "../../context/userContext";
import uploadImage from "../../utils/UploadImage";

// ---- Constants ----
const PASSWORD_HINT =
  "At least 8 characters including uppercase, lowercase, number, and special character";

function strengthScore(pw = "") {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[\W_]/.test(pw)) s++;
  return Math.min(s, 5);
}

// Local style injector for animated background blobs
function BackgroundStyles() {
  return (
    <style>{`
      @keyframes blob {
        0% { transform: translate(0px, 0px) scale(1); }
        33% { transform: translate(30px, -50px) scale(1.1); }
        66% { transform: translate(-20px, 20px) scale(0.9); }
        100% { transform: translate(0px, 0px) scale(1); }
      }
      .animate-blob { animation: blob 8s infinite; }
      .animation-delay-2000 { animation-delay: 2s; }
      .animation-delay-4000 { animation-delay: 4s; }
    `}</style>
  );
}

export default function SignUp() {
  const [profilePic, setProfilePic] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const context = useContext(UserContext);
  const updateUser = context?.updateUser || (() => {}); // fallback
  const navigate = useNavigate();

  const pwScore = useMemo(() => strengthScore(password), [password]);
  const pwPercent = (pwScore / 5) * 100;
  const pwColor =
    pwPercent < 40
      ? "bg-red-500"
      : pwPercent < 60
      ? "bg-orange-400"
      : pwPercent < 80
      ? "bg-yellow-400"
      : "bg-green-500";
  const pwLabel =
    ["Very Weak", "Weak", "Fair", "Good", "Strong"][Math.max(0, pwScore - 1)] ||
    "Very Weak";

  const handleSignUp = async (e) => {
    e.preventDefault();
    if (loading) return;

    if (!name.trim()) return setError("Please enter your name");
    if (!email.trim()) return setError("Please enter your email");
    if (!password.trim()) return setError("Please enter a password");
    if (password.trim() !== password) return setError("Password cannot start or end with spaces");

    const policy = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!policy.test(password)) return setError(PASSWORD_HINT);

    setError("");
    setLoading(true);

    try {
      let profileImageUrl = "";
      if (profilePic) {
        const uploadRes = await uploadImage(profilePic);
        profileImageUrl = uploadRes?.imageUrl || "";
      }

      // ✅ Connect to your backend
      const res = await axios.post("http://localhost:8000/api/auth/signup", {
        name,
        email: email.toLowerCase(),
        password,
        profileImageUrl,
      });

      if (res.data?.token) {
        localStorage.setItem("token", res.data.token);

        updateUser(
          res.data.user || {
            _id: res.data._id,
            name: res.data.name,
            email: res.data.email,
            profileImageUrl: res.data.profileImageUrl || null,
            token: res.data.token,
          }
        );

        toast.success("Welcome to Alpha Fit! Account created successfully.");
        navigate("/user/measurement-form", { replace: true });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message || "Signup failed. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <BackgroundStyles />
      <div className="relative min-h-screen bg-gradient-to-br from-red-50 via-gray-50 to-cyan-100 flex items-center justify-center py-12 px-4 overflow-hidden">
        {/* Subtle animated blobs for depth */}
        <div className="absolute top-0 -left-12 w-80 h-80 bg-red-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob"></div>
        <div className="absolute top-0 -right-12 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-16 left-20 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-2xl opacity-50 animate-blob animation-delay-4000"></div>

        <div className="relative z-10 w-full max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
              Create your <span className="text-red-500">Alpha Fit</span>{" "}
              Account
            </h1>
            <p className="mt-2 text-gray-600">
              Your fitness journey starts here 💪
            </p>
          </div>

          {/* Card */}
           <div className="w-full mx-auto p-8 rounded-2xl shadow-xl bg-white/70 backdrop-blur-xl">
             <form onSubmit={handleSignUp} className="space-y-6">
               {/* Avatar Selector */}
               <div className="flex flex-col items-center space-y-2">
                 <ProfilePhotoSelector
                  image={profilePic}
                  setImage={setProfilePic}
                />
                <p className="text-xs text-gray-500">
                  Add a profile photo (optional). Max 5MB.
                </p>
              </div>

              {/* Inputs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-medium text-gray-700">
                {/* Full name */}
                <div className="relative rounded-lg border border-gray-300 px-4 py-3 bg-white/80 focus-within:ring-2 focus-within:ring-red-500 focus-within:border-transparent transition-shadow">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-xs font-semibold text-gray-700">
                    Full name
                  </span>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full border-none bg-transparent focus:outline-none focus:ring-0"
                  />
                </div>

                {/* Email address */}
                <div className="relative rounded-lg border border-gray-300 px-4 py-3 bg-white/80 focus-within:ring-2 focus-within:ring-red-500 focus-within:border-transparent transition-shadow">
                  <span className="absolute -top-2 left-3 bg-white px-1 text-xs font-semibold text-gray-700">
                    Email address
                  </span>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full border-none bg-transparent focus:outline-none focus:ring-0"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="relative rounded-lg border border-gray-300 px-4 py-3 bg-white/80 focus-within:ring-2 focus-within:ring-red-500 focus-within:border-transparent transition-shadow">
                <span className="absolute -top-2 left-3 bg-white px-1 text-xs font-semibold text-gray-700">
                  Password
                </span>

                <div className="relative">
                  <input
                    className="w-full rounded-lg border border-transparent px-0 py-2 pr-10 focus:outline-none focus:ring-0 focus:border-transparent"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    type={showPw ? "text" : "password"}
                    autoComplete="new-password"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700"
                    onClick={() => setShowPw((v) => !v)}
                    aria-label={showPw ? "Hide password" : "Show password"}
                  >
                    {showPw ? (
                      <EyeSlashIcon className="h-5 w-5" />
                    ) : (
                      <EyeIcon className="h-5 w-5" />
                    )}
                  </button>
                </div>

                {/* Password Strength */}
                {password.length > 0 && (
                  <div className="mt-3">
                    <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${pwColor}`}
                        style={{ width: `${pwPercent}%` }}
                      />
                    </div>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-xs text-gray-500">{PASSWORD_HINT}</p>
                      <p className="text-xs font-semibold text-gray-600">
                        {pwLabel}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {error && (
                <p className="text-sm text-red-600 text-center">{error}</p>
              )}

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full md:w-auto px-6 py-3 text-white font-bold rounded-full bg-red-500 hover:bg-red-600 focus:ring-2 focus:ring-offset-2 focus:ring-red-500 shadow-lg transition-all duration-300 transform hover:scale-105 disabled:bg-red-300 disabled:cursor-not-allowed disabled:scale-100"
                >
                  {loading ? "Creating Account..." : "Create Account"}
                </button>
              </div>

              <p className="text-sm text-gray-700 text-center">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-red-500 hover:text-red-600 underline"
                >
                  Log in
                </Link>
              </p>
            </form>

            <div className="mt-6 text-center text-xs text-gray-500">
              By creating an account, you agree to the <br />
              <a href="#" className="underline hover:text-gray-700">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="underline hover:text-gray-700">
                Privacy Policy
              </a>
              .
            </div>
          </div>
        </div>
      </div>
    </>
  );
}



