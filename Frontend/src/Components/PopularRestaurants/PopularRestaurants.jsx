import React, { useState, useEffect, useContext, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Truck, ArrowRight, Heart, Sparkles, Store, Compass, ChevronLeft, ChevronRight } from 'lucide-react';
import { StoreContext } from '../Context/StoreContext';
import pasta_hero from '../../assets/pasta_hero.png';

const PopularRestaurants = () => {
  const navigate = useNavigate();
  const { likedRestaurants, toggleLikeRestaurant, url, selectedLocality } = useContext(StoreContext);
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const fetchPopular = async () => {
      if (!url) return;
      try {
        setLoading(true);
        const loc = selectedLocality || "All";
        const res = await axios.get(`${url}/api/restaurant/list?locality=${encodeURIComponent(loc)}&sortBy=distance`);
        if (res.data.success && res.data.data && res.data.data.length > 0) {
          const fetched = res.data.data.map((r, idx) => ({
            id: r._id || idx + 1,
            _id: r._id,
            name: r.name,
            rating: r.rating ? Number(r.rating) : 4.5,
            deliveryTime: r.etaDisplay || r.deliveryTime || "20-30 mins",
            distanceKm: r.distanceKm ?? 2.4,
            distanceDisplay: r.distanceDisplay || `${r.distanceKm || 2.4} km`,
            deliveryFee: r.deliveryFee || 35,
            freeDelivery: true,
            openNow: true,
            image: r.image ? (r.image.startsWith('http') ? r.image : `${url}/images/${r.image}`) : pasta_hero,
            cuisine: `${r.priceRange || "Gourmet Outlet"} • ${r.itemCount || 10} dishes`,
            address: r.locality ? `${r.locality}, Pune` : (r.location || "Pune City"),
            locality: r.locality || "Wakad",
            itemCount: r.itemCount || 10
          }));
          setRestaurants(fetched);
        }
      } catch (err) {
        console.error("Fetch popular restaurants error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPopular();
  }, [url, selectedLocality]);

  // Show top 8 restaurants in the slide row
  const topEightRestaurants = restaurants.slice(0, 8);

  const renderRestaurantCard = (restaurant) => {
    const isLiked = likedRestaurants?.[restaurant.id] || false;
    return (
      <div 
        key={restaurant.id}
        onClick={() => navigate(`/restaurant/${restaurant._id || restaurant.id}`)}
        className="w-72 sm:w-80 shrink-0 snap-start bg-white/85 dark:bg-[#352723]/85 backdrop-blur-md rounded-3xl overflow-hidden border border-gray-150 dark:border-white/10 shadow-xs hover:shadow-xl transition-all duration-300 group hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer"
      >
        {/* Top: Restaurant Image with Hover Zoom */}
        <div className="h-44 sm:h-48 w-full relative overflow-hidden shrink-0 bg-[#FFFBF9]">
          <img 
            src={restaurant.image} 
            alt={restaurant.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3.5 left-3.5 bg-white/95 dark:bg-[#2b1f1d]/95 backdrop-blur-xs text-[10px] font-bold px-2.5 py-1 rounded-full text-primary shadow-xs uppercase tracking-wider font-mono">
            ★ {restaurant.rating} Popular
          </div>
          {restaurant.openNow && (
            <div className="absolute top-3.5 right-3.5 bg-emerald-500 text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
              Open
            </div>
          )}

          {/* Heart Like Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleLikeRestaurant(restaurant.id);
            }}
            className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 z-10 cursor-pointer ${
              isLiked 
                ? "bg-rose-500 text-white border-rose-500 shadow-md scale-110" 
                : "bg-white/80 dark:bg-black/40 text-gray-600 dark:text-gray-200 border-white/40 hover:bg-white dark:hover:bg-black/60 hover:text-rose-500"
            }`}
            title={isLiked ? "Unlike restaurant" : "Like restaurant"}
          >
            <Heart className={`w-4 h-4 transition-transform ${isLiked ? "fill-current scale-110" : ""}`} />
          </button>
        </div>

        {/* Bottom: Restaurant Details */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 text-left">
          <div className="flex flex-col gap-1">
            {/* Name */}
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#2b1f1d] dark:text-[#f4f1ea] group-hover:text-primary transition-colors line-clamp-1">
              {restaurant.name}
            </h3>

            {/* Cuisine Info & Address */}
            <p className="text-[11px] text-gray-500 dark:text-[#a09a8e] font-sans font-medium line-clamp-1">
              {restaurant.cuisine}
            </p>
            <div className="flex items-center justify-between text-[10px] text-gray-500 dark:text-[#a09a8e]">
              <span className="flex items-center gap-1 font-semibold truncate max-w-[130px]">
                <MapPin className="w-3 h-3 shrink-0 text-primary" />
                {restaurant.address}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-orange-50 dark:bg-primary/10 text-primary font-bold font-mono shrink-0">
                {restaurant.distanceDisplay}
              </span>
            </div>
          </div>

          {/* Delivery stats & View Menu action */}
          <div className="flex items-center justify-between border-t border-gray-100 dark:border-white/5 pt-3 mt-1">
            <div className="flex flex-col gap-0.5 text-[10px] font-semibold text-gray-600 dark:text-[#d3cfc4]">
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-gray-400 dark:text-[#a09a8e]" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center gap-1 text-primary">
                <Truck className="w-3 h-3" />
                <span>Free Delivery</span>
              </div>
            </div>

            {/* View Menu Button */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/restaurant/${restaurant._id || restaurant.id}`);
              }}
              className="bg-primary hover:bg-[#e0531f] text-white text-[11px] font-bold px-3 py-1.5 rounded-xl transition-all shadow-xs hover:shadow-md cursor-pointer hover:scale-102 active:scale-97 flex items-center gap-1"
            >
              <span>Menu</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className='mt-4 mb-8 py-4 scroll-mt-32' id='popular-restaurants'>
      {/* Header with Navigation Controls */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider font-mono">
              <Sparkles size={11} /> Top Rated Spots
            </span>
          </div>
          <h2 className='font-serif text-2xl sm:text-3xl font-bold text-text-dark dark:text-[#fcfbfa]'>
            Popular Restaurants Near You
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-[#a09a8e] mt-1 font-medium">
            Slide to explore top 8 dining partners in Pune
          </p>
        </div>

        {/* Slide Controls & See All */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="flex items-center gap-1.5 mr-1">
            <button
              onClick={() => scroll('left')}
              className="w-8 h-8 rounded-full bg-white dark:bg-[#3a2b27] hover:bg-primary hover:text-white dark:hover:bg-primary text-text-dark dark:text-[#f4f1ea] border border-gray-200 dark:border-white/10 flex items-center justify-center transition-all shadow-2xs cursor-pointer active:scale-90"
              title="Slide Left"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-8 h-8 rounded-full bg-white dark:bg-[#3a2b27] hover:bg-primary hover:text-white dark:hover:bg-primary text-text-dark dark:text-[#f4f1ea] border border-gray-200 dark:border-white/10 flex items-center justify-center transition-all shadow-2xs cursor-pointer active:scale-90"
              title="Slide Right"
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <button 
            onClick={() => navigate('/restaurants')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-[#3a2b27] hover:bg-primary hover:text-white dark:hover:bg-primary text-text-dark dark:text-[#f4f1ea] border border-gray-200 dark:border-white/10 text-xs font-bold transition-all shadow-2xs hover:shadow-sm cursor-pointer group"
          >
            <span>View All ({restaurants.length})</span>
            <ArrowRight className="w-3.5 h-3.5 text-primary group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>

      {/* 🚀 HORIZONTAL SLIDING ROW */}
      <div 
        ref={scrollRef}
        className="flex items-stretch overflow-x-auto gap-5 sm:gap-6 no-scrollbar pb-4 pt-1 scroll-smooth snap-x snap-mandatory"
      >
        {topEightRestaurants.map(renderRestaurantCard)}

        {/* Direct End-of-Slide Card to Explore All Restaurants */}
        <div 
          onClick={() => navigate('/restaurants')}
          className="w-72 sm:w-80 shrink-0 snap-start bg-[#fffdfb] dark:bg-[#352723]/40 rounded-3xl border-2 border-dashed border-primary/40 flex flex-col items-center justify-center gap-3 p-6 text-center cursor-pointer hover:bg-primary/5 hover:border-primary transition-all duration-300 group min-h-[340px]"
        >
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-[#FF8A5B] text-white flex items-center justify-center shadow-md shadow-primary/20 group-hover:scale-110 group-hover:rotate-6 transition-transform">
            <Compass size={28} />
          </div>
          <h4 className="font-serif text-lg font-bold text-primary">
            Explore All {restaurants.length} Restaurants
          </h4>
          <p className="text-xs text-gray-500 dark:text-[#a09a8e] font-medium leading-relaxed max-w-[200px]">
            Discover full menus across Wakad, Baner, Hinjewadi, FC Road, Kothrud & more
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-bold text-primary group-hover:underline mt-1">
            Browse Directory <ArrowRight size={13} />
          </span>
        </div>
      </div>
    </div>
  );
};

export default PopularRestaurants;
