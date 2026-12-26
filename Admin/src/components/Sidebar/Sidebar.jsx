import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import axios from 'axios';
import {
  LayoutDashboard,
  Store,
  PlusCircle,
  Utensils,
  ShoppingBag,
  Headphones,
  Sparkles,
  Zap,
  TrendingUp
} from 'lucide-react';

const Sidebar = ({ url }) => {
  const [counts, setCounts] = useState({ restaurants: 19, dishes: 196, orders: 0 });

  useEffect(() => {
    if (!url) return;
    const loadQuickStats = async () => {
      try {
        const [rRes, fRes, oRes] = await Promise.allSettled([
          axios.get(`${url}/api/restaurant/list`),
          axios.get(`${url}/api/food/list`),
          axios.get(`${url}/api/order/list`)
        ]);

        const rCount = rRes.status === 'fulfilled' && rRes.value.data.success ? rRes.value.data.data.length : 19;
        const fCount = fRes.status === 'fulfilled' && fRes.value.data.success ? fRes.value.data.data.length : 196;
        const oCount = oRes.status === 'fulfilled' && oRes.value.data.success ? oRes.value.data.data.length : 0;

        setCounts({ restaurants: rCount, dishes: fCount, orders: oCount });
      } catch (e) {
        // silent fallback
      }
    };
    loadQuickStats();
  }, [url]);

  return (
    <aside className="w-full md:w-60 md:min-w-[240px] bg-white border-b md:border-b-0 md:border-r border-slate-200/80 p-2.5 sm:p-3 md:p-5 flex flex-col justify-between shadow-xs sticky top-[57px] md:top-[61px] z-40 md:z-10 backdrop-blur-md md:backdrop-blur-none bg-white/95 md:bg-white shrink-0">
      <div>
        <div className="flex items-center justify-between text-[10px] font-extrabold text-slate-400 tracking-widest pl-2.5 mb-3 uppercase hidden md:flex">
          <span>OPERATIONAL HUB</span>
          <span className="flex items-center gap-1 text-[#FF6B35] font-black">
            <Zap size={10} className="fill-[#FF6B35]" /> LIVE
          </span>
        </div>

        <div className="flex flex-row md:flex-col gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-0.5 md:pb-0 -mx-1 px-1">
          {/* 1. OVERVIEW */}
          <NavLink
            to='/overview'
            className={({ isActive }) =>
              `flex items-center justify-between gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2 md:py-2.5 rounded-2xl border transition-all duration-300 whitespace-nowrap shrink-0 md:shrink group ${
                isActive
                  ? 'bg-gradient-to-r from-[#FFF0EB] via-[#FFE5DC] to-[#FFF0EB] border-[#FF6B35]/50 text-[#FF6B35] shadow-sm md:translate-x-1 font-extrabold'
                  : 'border-transparent text-slate-600 hover:bg-[#FFF8F5] hover:text-[#FF6B35] md:hover:translate-x-1'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#FF6B35] to-[#FF8A5B] text-white shadow-md shadow-orange-500/30 scale-105'
                        : 'bg-slate-100 group-hover:bg-[#FF6B35] group-hover:text-white group-hover:scale-110'
                    }`}
                  >
                    <LayoutDashboard size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <p className="text-xs font-bold leading-tight">Overview</p>
                    <p className={`text-[9px] sm:text-[10px] font-medium hidden sm:block ${isActive ? 'text-[#E85A24]' : 'text-slate-400'}`}>
                      KPIs & Analytics
                    </p>
                  </div>
                </div>
                <span className="hidden md:inline-flex items-center text-[9px] font-black px-1.5 py-0.5 rounded-md bg-[#FF6B35]/10 text-[#FF6B35]">
                  MAIN
                </span>
              </>
            )}
          </NavLink>

          {/* 2. RESTAURANTS */}
          <NavLink
            to='/restaurants'
            className={({ isActive }) =>
              `flex items-center justify-between gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2 md:py-2.5 rounded-2xl border transition-all duration-300 whitespace-nowrap shrink-0 md:shrink group ${
                isActive
                  ? 'bg-gradient-to-r from-[#FFF0EB] via-[#FFE5DC] to-[#FFF0EB] border-[#FF6B35]/50 text-[#FF6B35] shadow-sm md:translate-x-1 font-extrabold'
                  : 'border-transparent text-slate-600 hover:bg-[#FFF8F5] hover:text-[#FF6B35] md:hover:translate-x-1'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#FF6B35] to-[#FF8A5B] text-white shadow-md shadow-orange-500/30 scale-105'
                        : 'bg-slate-100 group-hover:bg-[#FF6B35] group-hover:text-white group-hover:scale-110'
                    }`}
                  >
                    <Store size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <p className="text-xs font-bold leading-tight">Restaurants</p>
                    <p className={`text-[9px] sm:text-[10px] font-medium hidden sm:block ${isActive ? 'text-[#E85A24]' : 'text-slate-400'}`}>
                      Manage Outlets
                    </p>
                  </div>
                </div>
                <span className="hidden md:inline-flex items-center text-[10px] font-extrabold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 group-hover:bg-orange-100 group-hover:text-[#FF6B35]">
                  {counts.restaurants}
                </span>
              </>
            )}
          </NavLink>

          {/* 3. ADD DISH */}
          <NavLink
            to='/add'
            className={({ isActive }) =>
              `flex items-center justify-between gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2 md:py-2.5 rounded-2xl border transition-all duration-300 whitespace-nowrap shrink-0 md:shrink group ${
                isActive
                  ? 'bg-gradient-to-r from-[#FFF0EB] via-[#FFE5DC] to-[#FFF0EB] border-[#FF6B35]/50 text-[#FF6B35] shadow-sm md:translate-x-1 font-extrabold'
                  : 'border-transparent text-slate-600 hover:bg-[#FFF8F5] hover:text-[#FF6B35] md:hover:translate-x-1'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#FF6B35] to-[#FF8A5B] text-white shadow-md shadow-orange-500/30 scale-105'
                        : 'bg-slate-100 group-hover:bg-[#FF6B35] group-hover:text-white group-hover:scale-110'
                    }`}
                  >
                    <PlusCircle size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <p className="text-xs font-bold leading-tight">Add Dish</p>
                    <p className={`text-[9px] sm:text-[10px] font-medium hidden sm:block ${isActive ? 'text-[#E85A24]' : 'text-slate-400'}`}>
                      New Menu Item
                    </p>
                  </div>
                </div>
                <span className="hidden md:inline-flex items-center text-[9px] font-black text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-200/60">
                  +NEW
                </span>
              </>
            )}
          </NavLink>

          {/* 4. FOOD CATALOG */}
          <NavLink
            to='/list'
            className={({ isActive }) =>
              `flex items-center justify-between gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2 md:py-2.5 rounded-2xl border transition-all duration-300 whitespace-nowrap shrink-0 md:shrink group ${
                isActive
                  ? 'bg-gradient-to-r from-[#FFF0EB] via-[#FFE5DC] to-[#FFF0EB] border-[#FF6B35]/50 text-[#FF6B35] shadow-sm md:translate-x-1 font-extrabold'
                  : 'border-transparent text-slate-600 hover:bg-[#FFF8F5] hover:text-[#FF6B35] md:hover:translate-x-1'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#FF6B35] to-[#FF8A5B] text-white shadow-md shadow-orange-500/30 scale-105'
                        : 'bg-slate-100 group-hover:bg-[#FF6B35] group-hover:text-white group-hover:scale-110'
                    }`}
                  >
                    <Utensils size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <p className="text-xs font-bold leading-tight">Food Catalog</p>
                    <p className={`text-[9px] sm:text-[10px] font-medium hidden sm:block ${isActive ? 'text-[#E85A24]' : 'text-slate-400'}`}>
                      Dishes & Pricing
                    </p>
                  </div>
                </div>
                <span className="hidden md:inline-flex items-center text-[10px] font-extrabold px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 group-hover:bg-orange-100 group-hover:text-[#FF6B35]">
                  {counts.dishes}
                </span>
              </>
            )}
          </NavLink>

          {/* 5. ORDERS */}
          <NavLink
            to='/order'
            className={({ isActive }) =>
              `flex items-center justify-between gap-2 sm:gap-2.5 px-2.5 sm:px-3.5 py-2 md:py-2.5 rounded-2xl border transition-all duration-300 whitespace-nowrap shrink-0 md:shrink group ${
                isActive
                  ? 'bg-gradient-to-r from-[#FFF0EB] via-[#FFE5DC] to-[#FFF0EB] border-[#FF6B35]/50 text-[#FF6B35] shadow-sm md:translate-x-1 font-extrabold'
                  : 'border-transparent text-slate-600 hover:bg-[#FFF8F5] hover:text-[#FF6B35] md:hover:translate-x-1'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isActive
                        ? 'bg-gradient-to-br from-[#FF6B35] to-[#FF8A5B] text-white shadow-md shadow-orange-500/30 scale-105'
                        : 'bg-slate-100 group-hover:bg-[#FF6B35] group-hover:text-white group-hover:scale-110'
                    }`}
                  >
                    <ShoppingBag size={16} className="sm:w-[18px] sm:h-[18px]" />
                  </div>
                  <div className="flex flex-col text-left">
                    <p className="text-xs font-bold leading-tight">Orders</p>
                    <p className={`text-[9px] sm:text-[10px] font-medium hidden sm:block ${isActive ? 'text-[#E85A24]' : 'text-slate-400'}`}>
                      Live Tracking
                    </p>
                  </div>
                </div>
                {counts.orders > 0 && (
                  <span className="hidden md:inline-flex items-center text-[10px] font-black px-2 py-0.5 rounded-lg bg-blue-50 text-blue-600 border border-blue-200">
                    {counts.orders}
                  </span>
                )}
              </>
            )}
          </NavLink>
        </div>
      </div>

      {/* Bottom Pro Badge */}
      <div className="hidden md:block mt-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white p-4 rounded-2xl shadow-lg shadow-slate-900/10 relative overflow-hidden group">
        <div className="absolute -right-3 -top-3 w-16 h-16 bg-[#FF6B35]/20 rounded-full blur-xl group-hover:bg-[#FF6B35]/35 transition-all duration-500"></div>
        <div className="flex items-center gap-2 mb-1">
          <Sparkles size={14} className="text-[#FF8A5B] animate-bounce-subtle" />
          <p className="text-xs font-black">Cravely Master Control</p>
        </div>
        <p className="text-[10px] text-slate-400 font-medium leading-tight">
          19 Restaurants • 196+ Dishes • 100% Live
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
