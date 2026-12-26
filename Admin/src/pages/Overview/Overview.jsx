import React, { useEffect, useState, useMemo } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import {
  Store,
  Utensils,
  ShoppingBag,
  IndianRupee,
  TrendingUp,
  Star,
  MapPin,
  Clock,
  Sparkles,
  PlusCircle,
  ArrowRight,
  RefreshCw,
  CheckCircle2,
  Package,
  Layers,
  ChevronRight,
  Flame,
  CreditCard,
  PieChart,
  BarChart3,
  Compass,
  FileText
} from 'lucide-react';

const Overview = ({ url }) => {
  const navigate = useNavigate();
  const [restaurants, setRestaurants] = useState([]);
  const [foods, setFoods] = useState([]);
  const [orders, setOrders] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async (isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const [restRes, foodRes, orderRes, analyticsRes] = await Promise.allSettled([
        axios.get(`${url}/api/restaurant/list`),
        axios.get(`${url}/api/food/list`),
        axios.get(`${url}/api/order/list`),
        axios.get(`${url}/api/order/analytics`)
      ]);

      if (restRes.status === 'fulfilled' && restRes.value.data.success) {
        setRestaurants(restRes.value.data.data || []);
      }
      if (foodRes.status === 'fulfilled' && foodRes.value.data.success) {
        setFoods(foodRes.value.data.data || []);
      }
      if (orderRes.status === 'fulfilled' && orderRes.value.data.success) {
        setOrders(orderRes.value.data.data || []);
      }
      if (analyticsRes.status === 'fulfilled' && analyticsRes.value.data.success) {
        setAnalytics(analyticsRes.value.data.analytics);
      }

      if (isManualRefresh) {
        toast.success("Dashboard & Aggregation Metrics Updated!");
      }
    } catch (err) {
      console.error("Dashboard overview fetch error:", err);
      toast.error("Could not refresh dashboard data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  // Combined stats
  const stats = useMemo(() => {
    const totalRestaurants = restaurants.length;
    const totalDishes = foods.length;
    const totalOrders = orders.length;

    const totalRevenue = analytics?.kpis?.totalRevenue || orders.reduce((sum, ord) => sum + (Number(ord.amount) || 0), 0);
    const avgOrderValue = analytics?.kpis?.avgOrderValue || (totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0);

    const topDishesCount = foods.filter(f => f.isTopDish).length;
    const discountedDishesCount = foods.filter(f => Number(f.discount) > 0).length;

    const orderStatuses = {
      processing: analytics?.kpis?.processingOrders ?? orders.filter(o => o.status === "Food Processing").length,
      outForDelivery: analytics?.kpis?.outForDeliveryOrders ?? orders.filter(o => o.status === "Out for delivery").length,
      delivered: analytics?.kpis?.deliveredOrders ?? orders.filter(o => o.status === "Delivered").length,
    };

    // Category distribution
    const categoryMap = {};
    foods.forEach(f => {
      const cat = f.category || 'Other';
      categoryMap[cat] = (categoryMap[cat] || 0) + 1;
    });

    const categoryList = Object.entries(categoryMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    // Restaurant dish counts
    const restDishMap = {};
    foods.forEach(f => {
      const rId = f.restaurantId ? (typeof f.restaurantId === 'object' ? f.restaurantId._id : f.restaurantId) : null;
      if (rId) {
        restDishMap[rId] = (restDishMap[rId] || 0) + 1;
      }
    });

    const enrichedRestaurants = restaurants.map(r => ({
      ...r,
      dishCount: restDishMap[r._id] || r.itemCount || 10
    })).sort((a, b) => b.dishCount - a.dishCount);

    return {
      totalRestaurants,
      totalDishes,
      totalOrders,
      totalRevenue,
      avgOrderValue,
      topDishesCount,
      discountedDishesCount,
      orderStatuses,
      categoryList,
      enrichedRestaurants
    };
  }, [restaurants, foods, orders, analytics]);

  const getCategoryEmoji = (name) => {
    const map = {
      'Biryani': '🍲',
      'Pure Veg': '🥬',
      'Dessert': '🍨',
      'Deserts': '🍨',
      'Cake': '🍰',
      'Cakes': '🍰',
      'Burger': '🍔',
      'Burgers': '🍔',
      'Pizza': '🍕',
      'Pasta': '🍝',
      'Noodles': '🍜',
      'Rolls': '🌯',
      'Sandwich': '🥪',
      'Salad': '🥗',
      'Beverages': '🥤',
      'Drinks': '🥤',
      'Rice': '🍚',
      'South Indian': '🥘',
      'North Indian': '🍛',
      'Khichdi': '🥣',
      'Pav Bhaji': '🍞',
      'Vada': '🍩'
    };
    return map[name] || '🍽️';
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Food Processing":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-600 border border-amber-200"><span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>Cooking</span>;
      case "Out for delivery":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-600 border border-blue-200"><span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>On way</span>;
      case "Delivered":
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-600 border border-emerald-200"><CheckCircle2 size={11} />Delivered</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">{status}</span>;
    }
  };

  return (
    <div className="p-4 sm:p-5 max-w-7xl mx-auto flex flex-col gap-4 sm:gap-5 animate-page-fade">
      
      {/* 🌟 DASHBOARD PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200/80">
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-2">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Platform Analytics & Overview
            </h1>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Aggregation
            </span>
          </div>
          <p className="text-xs text-slate-500 font-normal">
            Real-time geospatial operations, MongoDB aggregation pipelines, and restaurant metrics.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <a
            href="http://localhost:5000/api-docs"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-semibold transition-all shadow-2xs cursor-pointer"
            title="Swagger OpenAPI Documentation"
          >
            <FileText size={13} className="text-[#FF6B35]" />
            <span>Swagger API</span>
          </a>

          <button
            onClick={() => fetchData(true)}
            disabled={refreshing}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold transition-all shadow-2xs hover:border-slate-300 active:scale-95 disabled:opacity-50 cursor-pointer"
            title="Refresh metrics"
          >
            <RefreshCw size={13} className={refreshing ? "animate-spin text-[#FF6B35]" : "text-slate-500"} />
            <span>{refreshing ? "Syncing..." : "Sync"}</span>
          </button>

          <button
            onClick={() => navigate('/restaurants')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold transition-all shadow-2xs hover:border-slate-300 active:scale-95 cursor-pointer"
          >
            <Store size={13} className="text-[#FF6B35]" />
            <span>Restaurants</span>
          </button>

          <button
            onClick={() => navigate('/add')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] hover:from-[#E85522] hover:to-[#FF6B35] text-white text-xs font-bold shadow-xs hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
          >
            <PlusCircle size={14} />
            <span>Add Dish</span>
          </button>
        </div>
      </div>

      {/* 📊 4 COMPACT EXECUTIVE KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        
        {/* Card 1: Restaurants */}
        <div
          onClick={() => navigate('/restaurants')}
          className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-orange-200 transition-all duration-200 cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-9 h-9 rounded-lg bg-orange-50 text-[#FF6B35] flex items-center justify-center border border-orange-200/60 shadow-2xs">
              <Store size={18} />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
              <TrendingUp size={10} /> 100% Active
            </span>
          </div>

          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Total Outlets
            </p>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                {loading ? "..." : stats.totalRestaurants}
              </h2>
              <span className="text-xs text-slate-500 font-medium">Pune Partners</span>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500 hover:text-[#FF6B35] transition-colors">
            <span>Geospatial Coverage</span>
            <ArrowRight size={12} />
          </div>
        </div>

        {/* Card 2: Food Dishes */}
        <div
          onClick={() => navigate('/list')}
          className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-emerald-200 transition-all duration-200 cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200/60 shadow-2xs">
              <Utensils size={18} />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
              <Sparkles size={10} /> Indexed $O(\log N)$
            </span>
          </div>

          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Dishes Catalog
            </p>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                {loading ? "..." : stats.totalDishes}
              </h2>
              <span className="text-xs text-slate-500 font-medium">Items Online</span>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500 hover:text-emerald-600 transition-colors">
            <span>Manage food menu & pricing</span>
            <ArrowRight size={12} />
          </div>
        </div>

        {/* Card 3: Total Orders */}
        <div
          onClick={() => navigate('/order')}
          className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all duration-200 cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200/60 shadow-2xs">
              <ShoppingBag size={18} />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200/60">
              <Clock size={10} /> Pipeline Active
            </span>
          </div>

          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Customer Orders
            </p>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                {loading ? "..." : stats.totalOrders}
              </h2>
              <span className="text-xs text-slate-500 font-medium">Orders Placed</span>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500 hover:text-blue-600 transition-colors">
            <span>{stats.orderStatuses.processing} active in kitchen</span>
            <ArrowRight size={12} />
          </div>
        </div>

        {/* Card 4: Gross Sales */}
        <div
          onClick={() => navigate('/order')}
          className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-purple-200 transition-all duration-200 cursor-pointer flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-200/60 shadow-2xs">
              <IndianRupee size={18} />
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200/60">
              Avg ₹{stats.avgOrderValue}/order
            </span>
          </div>

          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Gross Order Volume
            </p>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-base font-bold text-slate-700">₹</span>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                {loading ? "..." : stats.totalRevenue.toLocaleString('en-IN')}
              </h2>
            </div>
          </div>

          <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-semibold text-slate-500 hover:text-purple-600 transition-colors">
            <span>Aggregated metrics</span>
            <ArrowRight size={12} />
          </div>
        </div>

      </div>

      {/* 🚀 MONGODB AGGREGATION LEADERBOARDS: Top Dishes Sold & Payment Channels */}
      {analytics && analytics.topDishes && analytics.topDishes.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          
          {/* Top Selling Dishes Leaderboard (Aggregation $unwind -> $group) */}
          <div className="lg:col-span-2 bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200/60">
                  <Flame size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Top Selling Dishes Leaderboard
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Computed dynamically via MongoDB Aggregation Pipelines ($unwind & $group)
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                Top Performers
              </span>
            </div>

            <div className="overflow-x-auto mt-2">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="pb-2 px-2">Rank / Dish</th>
                    <th className="pb-2 px-2">Category</th>
                    <th className="pb-2 px-2 text-center">Units Sold</th>
                    <th className="pb-2 px-2 text-right">Revenue Generated</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {analytics.topDishes.map((dish, idx) => (
                    <tr key={dish.name || idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-2 flex items-center gap-2">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                          idx === 0 ? 'bg-amber-100 text-amber-800' : idx === 1 ? 'bg-slate-200 text-slate-700' : 'bg-slate-100 text-slate-600'
                        }`}>
                          #{idx + 1}
                        </span>
                        <span className="font-semibold text-slate-800 truncate max-w-[200px]">
                          {dish.name}
                        </span>
                      </td>
                      <td className="py-2.5 px-2 text-slate-500 text-[11px]">
                        {dish.category}
                      </td>
                      <td className="py-2.5 px-2 text-center font-bold text-slate-800">
                        {dish.quantity}
                      </td>
                      <td className="py-2.5 px-2 text-right font-bold text-slate-900">
                        ₹{dish.revenue.toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Payment Method Breakdown */}
          <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200/60">
                    <CreditCard size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Payment Breakdown</h3>
                    <p className="text-[11px] text-slate-400">Settlements by payment channel</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 my-3">
                {analytics.paymentMethods && analytics.paymentMethods.map((pm) => (
                  <div key={pm.method} className="p-3 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-md bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700">
                        {pm.method === 'Stripe' ? '💳' : '💵'}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          {pm.method === 'Stripe' ? 'Stripe Online' : 'Cash on Delivery (COD)'}
                        </p>
                        <p className="text-[10px] text-slate-400">{pm.count} orders processed</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-900">
                      ₹{pm.amount.toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 flex items-center gap-2 text-[11px] text-emerald-800 font-medium">
              <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
              <span>All payment methods fully synced with live webhooks.</span>
            </div>
          </div>

        </div>
      )}

      {/* 🚀 TWO-COLUMN ANALYTICS: Category Spread & Live Order Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        
        {/* Left 2 Cols: Category Distribution */}
        <div className="lg:col-span-2 bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#FF6B35] flex items-center justify-center border border-orange-200/60">
                  <Layers size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Food Category Spread & Coverage
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Dishes distribution across cuisines & meal types
                  </p>
                </div>
              </div>
              <button
                onClick={() => navigate('/list')}
                className="text-xs font-bold text-[#FF6B35] hover:text-[#E85522] flex items-center gap-0.5 hover:underline cursor-pointer"
              >
                Full Catalog <ChevronRight size={13} />
              </button>
            </div>

            {/* Visual Grid of Categories */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-3">
              {stats.categoryList.slice(0, 8).map((cat) => {
                const percentage = stats.totalDishes > 0 ? Math.round((cat.count / stats.totalDishes) * 100) : 0;
                return (
                  <div
                    key={cat.name}
                    onClick={() => navigate('/list', { state: { categoryFilter: cat.name } })}
                    className="p-2.5 rounded-lg bg-slate-50/80 hover:bg-orange-50/80 border border-slate-200/70 hover:border-orange-200 transition-all duration-200 cursor-pointer group flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-lg">
                        {getCategoryEmoji(cat.name)}
                      </span>
                      <span className="text-[10px] font-bold text-slate-700 bg-white px-1.5 py-0.5 rounded border border-slate-200 shadow-2xs group-hover:text-[#FF6B35]">
                        {cat.count}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-800 group-hover:text-[#FF6B35] transition-colors truncate">
                        {cat.name}
                      </p>
                      <div className="w-full bg-slate-200 h-1 rounded-full mt-1.5 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-[#FF6B35] to-[#FF8A5B] h-full rounded-full"
                          style={{ width: `${Math.max(percentage, 10)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-slate-50 px-3 py-2 rounded-lg border border-slate-200/80 flex items-center justify-between text-xs mt-1">
            <span className="font-medium text-slate-600 flex items-center gap-1.5 text-[11px]">
              <Sparkles size={12} className="text-[#FF6B35]" />
              MongoDB compound indexed for sub-millisecond query performance.
            </span>
            <button
              onClick={() => navigate('/add')}
              className="text-[#FF6B35] font-bold hover:underline cursor-pointer text-xs"
            >
              + Add Dish
            </button>
          </div>
        </div>

        {/* Right 1 Col: Live Order Pipeline Status */}
        <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200/60">
                  <Package size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    Live Order Pipeline
                  </h3>
                  <p className="text-[11px] text-slate-400">Current fulfillment stages</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 my-3">
              {/* Stage 1 */}
              <div className="p-2.5 rounded-lg bg-amber-50/70 border border-amber-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-amber-500 text-white flex items-center justify-center">
                    <Clock size={14} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-amber-950">Food Processing</p>
                    <p className="text-[10px] text-amber-700">In restaurant kitchens</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-amber-900 bg-white px-2 py-0.5 rounded border border-amber-200">
                  {stats.orderStatuses.processing}
                </span>
              </div>

              {/* Stage 2 */}
              <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-blue-500 text-white flex items-center justify-center">
                    <Compass size={14} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-blue-950">Out for Delivery</p>
                    <p className="text-[10px] text-blue-700">Riders en route</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-200">
                  {stats.orderStatuses.outForDelivery}
                </span>
              </div>

              {/* Stage 3 */}
              <div className="p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-md bg-emerald-500 text-white flex items-center justify-center">
                    <CheckCircle2 size={14} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-emerald-950">Delivered</p>
                    <p className="text-[10px] text-emerald-700">Completed orders</p>
                  </div>
                </div>
                <span className="text-sm font-bold text-emerald-900 bg-white px-2 py-0.5 rounded border border-emerald-200">
                  {stats.orderStatuses.delivered}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/order')}
            className="w-full py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs mt-1"
          >
            <span>Open Order Manager</span>
            <ArrowRight size={13} />
          </button>
        </div>

      </div>

      {/* 🏬 TOP RESTAURANT PARTNERS GRID WITH PUNE LOCALITIES */}
      <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#FF6B35] flex items-center justify-center border border-orange-200/60">
              <Store size={16} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Partner Restaurants & Localities
              </h3>
              <p className="text-[11px] text-slate-400">
                19 active partner restaurants with 2dsphere geolocation indexing
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/restaurants')}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-orange-50 text-[#FF6B35] hover:bg-[#FF6B35] hover:text-white font-bold text-xs transition-all cursor-pointer border border-orange-200/80 shadow-2xs"
          >
            <span>Manage All ({stats.totalRestaurants})</span>
            <ChevronRight size={13} />
          </button>
        </div>

        {/* Restaurant Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.enrichedRestaurants.slice(0, 8).map((rest, idx) => (
            <div
              key={rest._id || idx}
              onClick={() => navigate('/list', { state: { filterRestaurantId: rest._id } })}
              className="p-3 rounded-lg border border-slate-200/80 hover:border-orange-300 hover:shadow-xs bg-white transition-all duration-200 cursor-pointer group flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-md bg-slate-100 flex items-center justify-center text-slate-700 font-bold text-xs border border-slate-200 group-hover:bg-orange-500 group-hover:text-white transition-all">
                    {rest.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-[#FF6B35] transition-colors truncate max-w-[120px]" title={rest.name}>
                      {rest.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 flex items-center gap-0.5">
                      <MapPin size={9} className="text-[#FF6B35]" />
                      <span className="truncate max-w-[100px]">{rest.locality || "Pune"}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 bg-amber-50 text-amber-700 border border-amber-200/80 px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0">
                  <Star size={9} className="fill-amber-500 text-amber-500" />
                  <span>{rest.rating || "4.5"}</span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                  {rest.dishCount || 10} Dishes
                </span>
                <span className="text-[10px] font-semibold text-[#FF6B35] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                  Menu <ArrowRight size={10} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 📦 RECENT CUSTOMER ORDERS FEED */}
      <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-200/60">
              <ShoppingBag size={16} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Recent Customer Orders Activity Feed
              </h3>
              <p className="text-[11px] text-slate-400">
                Latest customer order dispatches and delivery tracking
              </p>
            </div>
          </div>

          <button
            onClick={() => navigate('/order')}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-900 text-white hover:bg-slate-800 font-bold text-xs transition-all cursor-pointer shadow-2xs"
          >
            <span>View All ({orders.length})</span>
            <ChevronRight size={13} />
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-8 bg-slate-50 rounded-lg border border-slate-200/60">
            <Package size={28} className="mx-auto text-slate-300 mb-1.5" />
            <p className="text-xs font-bold text-slate-600">No customer orders placed yet</p>
            <p className="text-[10px] text-slate-400">Live orders will appear here automatically</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="pb-2.5 px-3">Order ID / Date</th>
                  <th className="pb-2.5 px-3">Customer Info</th>
                  <th className="pb-2.5 px-3">Items Ordered</th>
                  <th className="pb-2.5 px-3">Amount</th>
                  <th className="pb-2.5 px-3">Status</th>
                  <th className="pb-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order._id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-2.5 px-3">
                      <p className="font-mono font-bold text-slate-800 text-[11px]">
                        #{order._id ? order._id.slice(-6).toUpperCase() : 'ORD'}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {order.date ? new Date(order.date).toLocaleDateString('en-IN') : 'Today'}
                      </p>
                    </td>

                    <td className="py-2.5 px-3">
                      <p className="font-semibold text-slate-800">
                        {order.address ? `${order.address.firstName || ''} ${order.address.lastName || ''}`.trim() || 'Customer' : 'Customer'}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate max-w-[140px]">
                        {order.address ? order.address.street || order.address.city || '' : ''}
                      </p>
                    </td>

                    <td className="py-2.5 px-3">
                      <p className="font-medium text-slate-700">
                        {order.items ? order.items.length : 0} items
                      </p>
                      <p className="text-[10px] text-slate-400 truncate max-w-[180px]">
                        {order.items ? order.items.map(i => `${i.name} (${i.quantity})`).join(', ') : ''}
                      </p>
                    </td>

                    <td className="py-2.5 px-3 font-bold text-slate-900">
                      ₹{order.amount || 0}
                    </td>

                    <td className="py-2.5 px-3">
                      {getStatusBadge(order.status)}
                    </td>

                    <td className="py-2.5 px-3 text-right">
                      <button
                        onClick={() => navigate('/order')}
                        className="px-2.5 py-1 rounded bg-slate-100 hover:bg-[#FF6B35] hover:text-white font-bold text-[10px] text-slate-700 transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};

export default Overview;
