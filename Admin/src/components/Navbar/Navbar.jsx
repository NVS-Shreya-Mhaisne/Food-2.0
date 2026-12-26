import React, { useState, useEffect } from 'react';
import { UtensilsCrossed, LogOut, Sparkles, Shield, ExternalLink, Bell, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("adminSession");
    if (setIsLoggedIn) {
      setIsLoggedIn(false);
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-8 py-3 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs animate-slide-down">
      <div className="flex items-center gap-4 sm:gap-6">
        <div
          onClick={() => navigate('/overview')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#FF6B35] to-[#FF8A5B] flex items-center justify-center text-white shadow-md shadow-orange-500/25 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
            <UtensilsCrossed size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-slate-900 tracking-tight leading-none group-hover:text-[#FF6B35] transition-colors">
              Cravely<span className="text-[#FF6B35]">.</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[9px] font-extrabold text-[#FF6B35] tracking-wider mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-live-dot"></span>
              <Sparkles size={10} className="animate-bounce-subtle" /> ADMIN CONTROL SUITE
            </span>
          </div>
        </div>

        {/* Live Clock Pill */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold">
          <Clock size={13} className="text-[#FF6B35]" />
          <span className="font-mono text-[11px]">{timeStr || "Live"}</span>
          <span className="text-slate-300">|</span>
          <span className="text-[10px] text-emerald-600 font-extrabold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Online
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Customer Storefront Direct Link */}
        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-2xs"
          title="Open customer food ordering portal in new tab"
        >
          <ExternalLink size={13} className="text-[#FF6B35]" />
          <span>Customer App</span>
        </a>

        {/* Super Admin Tag */}
        <div className="hidden sm:flex items-center gap-2 pr-3 border-r border-slate-200">
          <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200/60 shadow-xs">
            <Shield size={16} />
          </div>
          <div className="flex flex-col text-left">
            <p className="text-xs font-bold text-slate-900 leading-tight">Shreya (Super Admin)</p>
            <p className="text-[10px] text-emerald-600 font-semibold">Active Session</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 bg-[#FFF0EB] text-[#FF6B35] border border-[#FFD4C4] hover:bg-[#FF6B35] hover:text-white hover:border-[#FF6B35] hover:shadow-md hover:shadow-orange-500/25 hover:-translate-y-0.5 active:translate-y-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer shadow-xs"
          title="Logout of admin portal"
        >
          <LogOut size={15} className="group-hover:rotate-12 transition-transform duration-200" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Navbar;
