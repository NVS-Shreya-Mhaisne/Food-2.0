import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { UtensilsCrossed, Lock, Mail, ArrowRight, ShieldCheck, Eye, EyeOff, Sparkles, CheckCircle2 } from "lucide-react";

const Login = ({ url, setIsLoggedIn }) => {
  const [data, setData] = useState({ email: "shreya@gmail.com", password: "patil" });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const onChangeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleAutoFill = () => {
    setData({ email: "shreya@gmail.com", password: "patil" });
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    toast.info("Default admin credentials applied!");
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!data.email || !data.password) {
      toast.error("Please enter email and password");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${url}/api/user/login`, data);
      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        sessionStorage.setItem("token", res.data.token);
        sessionStorage.setItem("adminSession", "true");
        toast.success("Admin login successful!");
        setIsLoggedIn(true);
      } else {
        toast.error(res.data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error("Admin Login Error:", err);
      toast.error(err.response?.data?.message || "Login failed. Please verify credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#FFE5DC] via-[#FFF9F6] to-[#F5EBE6] p-5 relative overflow-hidden">
      {/* Decorative Animated Floating Background Glows */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#FF6B35]/15 rounded-full blur-3xl animate-float pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl animate-float pointer-events-none" style={{ animationDelay: '1.5s' }}></div>

      <div className="w-full max-w-md bg-white/95 backdrop-blur-xl rounded-3xl border border-slate-200/90 shadow-2xl p-8 sm:p-10 flex flex-col gap-6 animate-slide-up relative z-10 card-hover-effect">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-3">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FF8A5B] text-white flex items-center justify-center shadow-lg shadow-orange-500/35 animate-bounce-subtle">
              <UtensilsCrossed size={32} />
            </div>
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-md">
              <Sparkles size={12} className="text-[#FF6B35]" />
            </div>
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Cravely<span className="text-[#FF6B35]">.</span> Admin
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Sign in with admin credentials to access dashboard
          </p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={onSubmitHandler}>
          <div className="flex flex-col gap-1.5 animate-slide-up stagger-1">
            <label className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Mail size={13} className="text-[#FF6B35]" /> Email Address
            </label>
            <div className="relative flex items-center group">
              <Mail size={18} className="absolute left-3.5 text-slate-400 group-focus-within:text-[#FF6B35] transition-colors pointer-events-none" />
              <input
                type="email"
                name="email"
                placeholder="admin@cravely.com"
                value={data.email}
                onChange={onChangeHandler}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#FF6B35] focus:ring-2 focus:ring-[#FF6B35]/20 outline-none transition-all duration-200"
                required
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 animate-slide-up stagger-2">
            <label className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Lock size={13} className="text-[#FF6B35]" /> Password
            </label>
            <div className="relative flex items-center group">
              <Lock size={18} className="absolute left-3.5 text-slate-400 group-focus-within:text-[#FF6B35] transition-colors pointer-events-none" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={data.password}
                onChange={onChangeHandler}
                className="w-full pl-11 pr-11 py-3 rounded-xl border border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-800 focus:bg-white focus:border-[#FF6B35] focus:ring-2 focus:ring-[#FF6B35]/20 outline-none transition-all duration-200"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 text-slate-400 hover:text-slate-700 cursor-pointer transition-transform duration-200 hover:scale-110"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] hover:from-[#E85522] hover:to-[#FF6B35] text-white font-extrabold py-3.5 px-5 rounded-xl shadow-lg shadow-orange-500/25 hover:shadow-orange-500/45 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 text-xs uppercase tracking-wider mt-2 disabled:opacity-60 group animate-slide-up stagger-3"
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Authenticating...
              </span>
            ) : (
              <>
                Sign In to Dashboard <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-200" />
              </>
            )}
          </button>
        </form>

        {/* Default Credentials Helper Box with Micro-Interactions */}
        <div className="bg-orange-50/80 border border-orange-200/80 rounded-2xl p-3.5 text-xs text-slate-700 flex flex-col gap-2 transition-all hover:bg-orange-50 hover:shadow-xs animate-slide-up stagger-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-orange-900 flex items-center gap-1.5">
              🔑 Default Admin Credentials
            </span>
            <button
              type="button"
              onClick={handleAutoFill}
              className="text-[11px] font-bold text-[#FF6B35] hover:text-[#E85522] bg-white px-2.5 py-0.5 rounded-lg border border-orange-200/90 shadow-2xs hover:shadow-xs transition-all cursor-pointer inline-flex items-center gap-1"
            >
              {copied ? <CheckCircle2 size={12} className="text-emerald-600" /> : null}
              {copied ? "Filled!" : "Auto Fill"}
            </button>
          </div>
          <div className="flex flex-col gap-1 font-medium text-slate-600">
            <div className="flex items-center justify-between">
              <span>Email / User ID:</span>
              <code className="bg-white px-2 py-0.5 rounded-md border border-orange-200 font-mono font-bold text-slate-800">
                shreya@gmail.com
              </code>
            </div>
            <div className="flex items-center justify-between">
              <span>Password:</span>
              <code className="bg-white px-2 py-0.5 rounded-md border border-orange-200 font-mono font-bold text-slate-800">
                patil
              </code>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 font-semibold pt-2 border-t border-slate-100">
          <ShieldCheck size={15} className="text-emerald-500 animate-pulse-glow" /> Authorized Admin Access Only
        </div>
      </div>
    </div>
  );
};

export default Login;
