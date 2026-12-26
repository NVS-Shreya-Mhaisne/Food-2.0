import React, { useState, useEffect, useRef, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Clock, 
  ChevronDown, 
  SlidersHorizontal, 
  ArrowLeft,
  Star,
  Search,
  X,
  Heart,
  Utensils,
  Store,
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Compass,
  Navigation
} from 'lucide-react';
import { StoreContext } from '../../Components/Context/StoreContext';
import SkeletonRestaurantCard from '../../Components/PopularRestaurants/SkeletonRestaurantCard';

const PUNE_LOCALITIES_LIST = [
  "All",
  "Wakad",
  "Baner",
  "Hinjewadi",
  "Kothrud",
  "FC Road",
  "Shivaji Nagar",
  "Koregaon Park",
  "Viman Nagar",
  "Kalyani Nagar",
  "Aundh",
  "Camp"
];

const Restaurants = () => {
  const navigate = useNavigate();
  const { restaurantList, likedRestaurants, toggleLikeRestaurant, url, selectedLocality, changeLocality } = useContext(StoreContext);
  const [searchQuery, setSearchQuery] = useState('');

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // Filter States
  const [activeSort, setActiveSort] = useState('distance'); // distance, rating, time, relevance
  const [fastDelivery, setFastDelivery] = useState(false);
  const [minRating, setMinRating] = useState('all'); // all, 4.0, 4.5
  const [activeLocality, setActiveLocality] = useState(selectedLocality || 'All');
  
  // Dropdown UI States
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownRef = useRef(null);

  // Sync locality when context changes
  useEffect(() => {
    if (selectedLocality) {
      setActiveLocality(selectedLocality);
    }
  }, [selectedLocality]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const formattedRestaurants = (restaurantList && restaurantList.length > 0)
    ? restaurantList.map((r, index) => {
        const cuisines = r.priceRange ? [r.priceRange, "Gourmet Outlet"] : ["Multi-Cuisine", "Gourmet Outlet"];
        return {
          id: r._id || index + 1,
          _id: r._id,
          name: r.name,
          ownerName: r.ownerName,
          rating: r.rating ? Number(r.rating) : 4.5,
          deliveryTime: r.etaDisplay || r.deliveryTime || "20-30 mins",
          avgTime: parseInt(r.etaDisplay || r.deliveryTime) || 25,
          distanceKm: r.distanceKm ?? 2.4,
          distanceDisplay: r.distanceDisplay || `${r.distanceKm || 2.4} km`,
          freeDelivery: true,
          locality: r.locality || "Wakad",
          location: r.locality ? `${r.locality}, Pune` : (r.location || "Pune City"),
          itemCount: r.itemCount || 10,
          priceRange: r.priceRange || "₹₹ Moderate",
          cuisines: cuisines,
          image: r.image ? (r.image.startsWith('http') ? r.image : `${url}/images/${r.image}`) : "",
          offer: "FREE DELIVERY ON ORDERS ABOVE ₹199"
        };
      })
    : [];

  // Filter & Sort Logic according to location & criteria
  const filteredRestaurants = formattedRestaurants.filter(rest => {
    // Locality Filter
    if (activeLocality !== 'All' && activeLocality !== 'all') {
      if (rest.locality?.toLowerCase() !== activeLocality.toLowerCase()) {
        // also check if address contains locality
        if (!rest.location?.toLowerCase().includes(activeLocality.toLowerCase())) {
          return false;
        }
      }
    }

    // Search Query Filter
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchesSearch = rest.name.toLowerCase().includes(q) || 
                            rest.location.toLowerCase().includes(q) ||
                            rest.locality.toLowerCase().includes(q) ||
                            rest.cuisines.some(c => c.toLowerCase().includes(q));
      if (!matchesSearch) return false;
    }

    // Fast Delivery Filter (< 25 mins)
    if (fastDelivery && rest.avgTime > 25) return false;

    // Rating Filter
    if (minRating === '4.0' && rest.rating < 4.0) return false;
    if (minRating === '4.5' && rest.rating < 4.5) return false;

    return true;
  }).sort((a, b) => {
    if (activeSort === 'distance') return a.distanceKm - b.distanceKm;
    if (activeSort === 'rating') return b.rating - a.rating;
    if (activeSort === 'time') return a.avgTime - b.avgTime;
    return 0; // relevance
  });

  const resetFilters = () => {
    setActiveSort('distance');
    setFastDelivery(false);
    setMinRating('all');
    setActiveLocality('All');
    if (changeLocality) {
      changeLocality('All');
    }
    setActiveDropdown(null);
    setSearchQuery('');
  };

  const handleLocalityPillClick = (locality) => {
    setActiveLocality(locality);
    if (changeLocality) {
      changeLocality(locality);
    }
  };

  const activeFiltersCount = 
    (activeSort !== 'distance' ? 1 : 0) + 
    (fastDelivery ? 1 : 0) + 
    (activeLocality !== 'All' ? 1 : 0) +
    (minRating !== 'all' ? 1 : 0);

  return (
    <div className="relative min-h-screen bg-bg-warm/80 dark:bg-[#211714]/80 backdrop-blur-xl mesh-bg transition-all duration-300 pb-20">
      {/* Background ambient lights */}
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] right-10 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Main Content */}
      <div className="w-[90%] sm:w-[85%] lg:w-[80%] mx-auto py-8 pt-10 relative z-10">
        
        {/* Navigation Breadcrumb & Back button */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-xs font-bold text-gray-500 hover:text-primary dark:text-[#a09a8e] dark:hover:text-primary transition-colors mb-6 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to home
        </button>

        {/* Hero Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider font-mono">
                <MapPin size={12} className="text-primary" /> Delivery in {!selectedLocality || selectedLocality === "All" ? "All Pune" : `${selectedLocality}, Pune`}
              </span>
              <span className="text-xs font-mono font-bold text-gray-400 dark:text-[#7f796d]">
                • {filteredRestaurants.length} Restaurants Available
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black text-text-dark dark:text-[#f4f1ea] capitalize">
              Discover Restaurants
            </h1>
            <p className="text-sm sm:text-base text-gray-600 dark:text-[#a09a8e] max-w-xl leading-relaxed mt-1">
              Find partner restaurants ordered by proximity to your area with instant delivery calculations.
            </p>
          </div>

          {/* Search Bar for Restaurants */}
          <div className="relative w-full max-w-xs md:max-w-sm self-start md:self-auto flex-shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-[#a09a8e]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search restaurants, locality, or cuisine..."
              className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white/80 dark:bg-[#352723]/80 border border-gray-200/80 dark:border-[#4a3833] text-xs text-text-dark dark:text-[#f4f1ea] placeholder-gray-400 dark:placeholder-[#8c8477] focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-bold shadow-xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-white p-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* 📍 PUNE LOCALITY PILLS QUICK SELECTOR */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-5">
          <span className="text-[11px] font-bold text-gray-400 dark:text-[#7f796d] uppercase font-mono tracking-wider shrink-0 flex items-center gap-1 mr-1">
            <Compass size={13} className="text-primary" /> Locality:
          </span>
          {PUNE_LOCALITIES_LIST.map((locality) => (
            <button
              key={locality}
              onClick={() => handleLocalityPillClick(locality)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all cursor-pointer border ${
                activeLocality === locality
                  ? "bg-primary text-white border-primary shadow-xs scale-102"
                  : "bg-white/80 dark:bg-[#352723]/80 text-text-dark dark:text-[#d3cfc4] border-gray-200/80 dark:border-white/10 hover:border-primary/40"
              }`}
            >
              {locality === 'All' ? 'All Pune' : locality}
            </button>
          ))}
        </div>

        {/* Filter & Sort Control Row */}
        <div className="relative flex flex-wrap gap-2.5 items-center mb-8 pb-4 border-b border-gray-200/50 dark:border-white/5" ref={dropdownRef}>
          
          {/* Main Filter Pill / Reset Option */}
          <button 
            onClick={resetFilters}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
              activeFiltersCount > 0 
                ? "bg-primary text-white border-primary shadow-md shadow-primary/20" 
                : "bg-white/80 dark:bg-[#352723]/80 text-[#2b1f1d] dark:text-[#f4f1ea] border-gray-200/80 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-[#43322d]"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter{activeFiltersCount > 0 ? ` (${activeFiltersCount})` : ''}</span>
          </button>

          {/* Sort By Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setActiveDropdown(activeDropdown === 'sort' ? null : 'sort')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border bg-white/80 dark:bg-[#352723]/80 text-[#2b1f1d] dark:text-[#f4f1ea] border-gray-200/80 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-[#43322d] transition-all cursor-pointer ${
                activeSort !== 'relevance' ? "ring-2 ring-primary border-primary/50 text-primary" : ""
              }`}
            >
              <span>Sort By: {
                activeSort === 'distance' ? 'Nearest First 📍' :
                activeSort === 'rating' ? 'Top Ratings ⭐' :
                activeSort === 'time' ? 'Fastest Delivery ⚡' : 'Relevance'
              }</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'sort' ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {activeDropdown === 'sort' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 mt-2 w-52 bg-white dark:bg-[#2b1f1d] border border-gray-150 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden z-20"
                >
                  {[
                    { value: 'distance', label: 'Nearest First 📍' },
                    { value: 'rating', label: 'Customer Rating ⭐' },
                    { value: 'time', label: 'Fastest Delivery ⚡' },
                    { value: 'relevance', label: 'All Relevance' }
                  ].map(option => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setActiveSort(option.value);
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-4 py-3 text-xs font-bold text-gray-700 dark:text-[#d3cfc4] hover:bg-primary/5 hover:text-primary dark:hover:bg-[#3d2f2b] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>{option.label}</span>
                      {activeSort === option.value && <Star className="w-3.5 h-3.5 text-primary fill-current" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Fast Delivery Filter */}
          <button 
            onClick={() => setFastDelivery(!fastDelivery)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
              fastDelivery 
                ? "bg-primary text-white border-primary shadow-sm" 
                : "bg-white/80 dark:bg-[#352723]/80 text-[#2b1f1d] dark:text-[#f4f1ea] border-gray-200/80 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-[#43322d]"
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span>Fast Delivery (≤25 min)</span>
          </button>

          {/* Ratings Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setActiveDropdown(activeDropdown === 'rating' ? null : 'rating')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border bg-white/80 dark:bg-[#352723]/80 text-[#2b1f1d] dark:text-[#f4f1ea] border-gray-200/80 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-[#43322d] transition-all cursor-pointer ${
                minRating !== 'all' ? "ring-2 ring-primary border-primary/50 text-primary" : ""
              }`}
            >
              <span>Ratings: {minRating === 'all' ? 'All' : `${minRating}+`}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === 'rating' ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {activeDropdown === 'rating' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-0 mt-2 w-44 bg-white dark:bg-[#2b1f1d] border border-gray-150 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden z-20"
                >
                  {[
                    { value: 'all', label: 'All Ratings' },
                    { value: '4.0', label: '4.0+ Rated' },
                    { value: '4.5', label: '4.5+ Top Rated' },
                  ].map(option => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setMinRating(option.value);
                        setActiveDropdown(null);
                      }}
                      className="w-full text-left px-4 py-3 text-xs font-bold text-gray-700 dark:text-[#d3cfc4] hover:bg-primary/5 hover:text-primary dark:hover:bg-[#3d2f2b] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span>{option.label}</span>
                      {minRating === option.value && <Star className="w-3.5 h-3.5 text-primary fill-current" />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Reset Filters button */}
          {activeFiltersCount > 0 && (
            <button 
              onClick={resetFilters}
              className="text-xs font-bold text-primary hover:underline ml-auto flex items-center gap-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>

        {/* Restaurant List Cards */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredRestaurants.map((restaurant) => {
              const isLiked = likedRestaurants?.[restaurant.id] || false;
              return (
                <div 
                  key={restaurant.id}
                  onClick={() => navigate(`/restaurant/${restaurant._id || restaurant.id}`)}
                  className="bg-white/80 dark:bg-[#352723]/80 backdrop-blur-md rounded-3xl overflow-hidden border border-gray-150 dark:border-white/10 shadow-xs hover:shadow-xl transition-all duration-300 group hover:-translate-y-1.5 flex flex-col justify-between cursor-pointer"
                >
                  {/* Image with Tag & Like */}
                  <div className="h-48 w-full relative overflow-hidden flex-shrink-0 bg-[#FFFBF9]">
                    <img 
                      src={restaurant.image || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80"} 
                      alt={restaurant.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3.5 left-3.5 bg-white/95 dark:bg-[#2b1f1d]/95 backdrop-blur-xs text-[10px] font-bold px-2.5 py-1 rounded-full text-primary shadow-xs font-mono uppercase">
                      ★ {restaurant.rating} Rated
                    </div>

                    {/* Distance Pill */}
                    <div className="absolute bottom-3 left-3 bg-black/75 backdrop-blur-xs text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-xs">
                      <MapPin size={10} className="text-primary" />
                      <span>{restaurant.distanceDisplay}</span>
                    </div>

                    {/* Like button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLikeRestaurant(restaurant.id);
                      }}
                      className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 z-10 cursor-pointer ${
                        isLiked 
                          ? "bg-rose-500 text-white border-rose-500 shadow-md scale-110" 
                          : "bg-white/80 dark:bg-black/40 text-gray-600 dark:text-gray-200 border-white/40 hover:bg-white dark:hover:bg-black/60 hover:text-rose-500"
                      }`}
                      title={isLiked ? "Unlike restaurant" : "Like restaurant"}
                    >
                      <Heart className={`w-4 h-4 transition-transform ${isLiked ? "fill-current scale-110" : ""}`} />
                    </button>
                  </div>

                  {/* Content Info */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 text-left">
                    <div className="flex flex-col gap-1">
                      <h3 className="font-serif text-base sm:text-lg font-bold text-[#2b1f1d] dark:text-[#f4f1ea] group-hover:text-primary transition-colors line-clamp-1">
                        {restaurant.name}
                      </h3>
                      <p className="text-[11px] text-gray-500 dark:text-[#a09a8e] font-sans font-medium line-clamp-1">
                        {restaurant.priceRange} • {restaurant.itemCount} Dishes
                      </p>
                      <div className="flex items-center justify-between text-[10px] text-gray-400 dark:text-[#7f796d]">
                        <span className="truncate max-w-[130px]">{restaurant.location}</span>
                        <span className="font-bold text-primary">{restaurant.locality}</span>
                      </div>
                    </div>

                    {/* Delivery & CTA */}
                    <div className="flex items-center justify-between border-t border-gray-100 dark:border-white/5 pt-3 mt-1">
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-gray-600 dark:text-[#d3cfc4]">
                        <Clock className="w-3 h-3 text-gray-400 dark:text-[#a09a8e]" />
                        <span>{restaurant.deliveryTime}</span>
                      </div>

                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/restaurant/${restaurant._id || restaurant.id}`);
                        }}
                        className="bg-primary hover:bg-[#e0531f] text-white text-[11px] font-bold px-3.5 py-1.5 rounded-xl transition-all shadow-xs hover:shadow-md cursor-pointer hover:scale-102 active:scale-97 flex items-center gap-1"
                      >
                        <span>Menu</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center p-12 bg-white/60 dark:bg-[#2d211d]/60 backdrop-blur-sm rounded-3xl border border-gray-200/80 dark:border-white/5 my-8">
            <Store className="w-12 h-12 text-gray-300 dark:text-[#5a4843] mb-3" />
            <h3 className="font-serif text-xl font-bold text-text-dark dark:text-[#f4f1ea] mb-1">
              No Restaurants Found in this Area
            </h3>
            <p className="text-xs text-gray-500 dark:text-[#a09a8e] max-w-sm mb-4">
              We couldn't find any restaurants matching your location or filter selection. Try choosing another locality or clearing filters.
            </p>
            <button
              onClick={resetFilters}
              className="px-5 py-2 rounded-full bg-primary text-white text-xs font-bold shadow-md hover:bg-[#e0531f] transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Restaurants;
