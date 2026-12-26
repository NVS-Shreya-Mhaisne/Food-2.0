import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Search, Utensils, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TYPE_CONFIG = {
  cart: {
    icon: ShoppingBag,
    title: "Your Cart is Empty",
    description: "Looks like you haven't added any delicious dishes yet. Explore top restaurants and satisfy your cravings!",
    ctaText: "Explore Dishes",
    ctaPath: "/"
  },
  favorites: {
    icon: Heart,
    title: "No Favorites Yet",
    description: "You haven't liked any dishes or restaurants yet. Tap the heart icon on any dish to save it here.",
    ctaText: "Discover Menu",
    ctaPath: "/"
  },
  search: {
    icon: Search,
    title: "No Results Found",
    description: "We couldn't find any dishes or cuisines matching your search. Try checking your spelling or searching for another dish.",
    ctaText: "Reset Search",
    ctaPath: null
  },
  orders: {
    icon: Utensils,
    title: "No Past Orders",
    description: "You haven't placed any food orders yet. Pick your favorite cuisine and treat yourself today!",
    ctaText: "Order Now",
    ctaPath: "/"
  }
};

export const EmptyState = ({ type = "cart", customTitle, customDescription, onReset, customCta }) => {
  const navigate = useNavigate();
  const config = TYPE_CONFIG[type] || TYPE_CONFIG.cart;
  const Icon = config.icon;

  const handleCtaClick = () => {
    if (onReset) {
      onReset();
    } else if (config.ctaPath) {
      navigate(config.ctaPath);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center text-center p-8 sm:p-12 my-6 bg-white/70 dark:bg-[#2d211d]/70 backdrop-blur-sm rounded-3xl border border-gray-200/80 dark:border-white/5 max-w-md mx-auto shadow-sm"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-4 shadow-xs">
        <Icon size={32} />
      </div>

      <h3 className="font-serif text-xl sm:text-2xl font-bold text-text-dark dark:text-[#f4f1ea] mb-2">
        {customTitle || config.title}
      </h3>

      <p className="text-xs sm:text-sm text-gray-500 dark:text-[#a09a8e] leading-relaxed mb-6 max-w-xs">
        {customDescription || config.description}
      </p>

      {(customCta || config.ctaText) && (
        <button
          onClick={handleCtaClick}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary hover:bg-[#e0531f] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
        >
          {type === "search" && <RotateCcw size={14} />}
          <span>{customCta || config.ctaText}</span>
        </button>
      )}
    </motion.div>
  );
};

export default EmptyState;
