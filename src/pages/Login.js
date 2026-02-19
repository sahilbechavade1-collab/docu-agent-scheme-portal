import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, ClipboardList } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function Login() {
  const navigate = useNavigate();
  const { isLoggedIn, setUsername, setIsLoggedIn, addLog } = useApp();
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (isLoggedIn) navigate("/", { replace: true });
  }, [isLoggedIn, navigate]);

  const handleLogin = () => {
    if (email.trim()) {
      setUsername(email.trim());
      setIsLoggedIn(true);
      addLog(`User logged in as: ${email.trim()}`);
      navigate("/");
    }
  };

  return (
    <div className="flex min-h-screen bg-white">
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12">
        <div className="flex items-center gap-3 mb-12">
          <ShieldCheck className="w-8 h-8 text-primary" />
          <span className="font-bold text-slate-800 text-lg">Government Docu-Agent Demo Hackathon Portal</span>
        </div>

        <div className="max-w-md">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">Welcome Back!</h1>
          <p className="text-slate-500 mb-8">Please enter demo login details below</p>

          <div className="space-y-5">
            <div>
              <label className="block font-semibold text-slate-700 mb-2">Email</label>
              <input
                type="text"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-2">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <p className="text-right text-sm text-slate-500 mt-1 cursor-pointer hover:text-primary">Forgot password?</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogin}
            className="w-full mt-6 py-3.5 rounded-xl bg-primary text-white font-bold hover:bg-primary-dark transition"
          >
            Sign in
          </button>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-slate-500">Or continue</span>
            </div>
          </div>

          <button
            type="button"
            className="w-full py-3 rounded-xl border border-slate-200 flex items-center justify-center gap-2 font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-5 h-5" />
            Log in with Google
          </button>

          <p className="text-center text-slate-500 mt-8">
            Don&apos;t have an account? <span className="text-primary font-bold cursor-pointer">Sign Up</span>
          </p>
        </div>
      </div>

      <div className="hidden lg:flex flex-1 bg-primary/90 rounded-l-3xl flex-col justify-center items-center p-12 text-white">
        <div className="relative w-48 h-48 flex items-center justify-center">
          <div className="absolute inset-0 bg-white/20 rounded-full" />
          <div className="relative bg-white rounded-full w-36 h-36 flex items-center justify-center shadow-xl">
            <ClipboardList className="w-16 h-16 text-primary" />
          </div>
          <div className="absolute top-2 right-0 bg-emerald-500 p-2 rounded-lg shadow animate-bounce">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div className="absolute bottom-4 left-0 bg-emerald-500 p-2 rounded-lg shadow animate-bounce" style={{ animationDelay: "0.5s" }}>
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
        </div>
        <p className="mt-8 text-center text-white/95 max-w-sm leading-relaxed">
          A demo of a secure digital platform for checking eligibility and applying for government schemes. Designed for hackathon demo—transparency, faster processing, and easy document submission. Login to begin your application journey.
        </p>
        <div className="flex gap-2 mt-8">
          <span className="w-8 h-2 rounded-full bg-white" />
          <span className="w-2 h-2 rounded-full bg-white/50" />
          <span className="w-2 h-2 rounded-full bg-white/50" />
        </div>
      </div>
    </div>
  );
}
