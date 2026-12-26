import React from 'react';

export const RestaurantCardSkeleton = () => {
  return (
    <div className="relative flex flex-col bg-white dark:bg-[#2d211d] rounded-2xl sm:rounded-3xl border border-gray-150 dark:border-white/5 overflow-hidden shadow-sm animate-pulse">
      {/* Image Skeleton */}
      <div className="relative w-full h-44 sm:h-48 bg-gray-200 dark:bg-white/10" />

      {/* Content Skeleton */}
      <div className="p-4 sm:p-5 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="h-5 bg-gray-200 dark:bg-white/10 rounded-md w-1/2" />
          <div className="h-5 w-12 bg-gray-200 dark:bg-white/10 rounded-md" />
        </div>

        <div className="h-3 bg-gray-100 dark:bg-white/5 rounded-md w-3/4" />

        <div className="flex items-center gap-3 pt-3 border-t border-gray-100 dark:border-white/5">
          <div className="h-4 bg-gray-200 dark:bg-white/10 rounded-md w-1/3" />
          <div className="h-4 bg-gray-200 dark:bg-white/10 rounded-md w-1/3" />
        </div>
      </div>
    </div>
  );
};

export default RestaurantCardSkeleton;
