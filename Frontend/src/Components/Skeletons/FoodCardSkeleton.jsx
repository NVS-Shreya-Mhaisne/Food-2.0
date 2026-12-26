import React from 'react';

export const FoodCardSkeleton = () => {
  return (
    <div className="relative flex flex-col bg-white dark:bg-[#2d211d] rounded-2xl sm:rounded-3xl border border-gray-100 dark:border-white/5 overflow-hidden shadow-sm animate-pulse">
      {/* Image Skeleton */}
      <div className="relative w-full aspect-[4/3] bg-gray-200 dark:bg-white/10" />

      {/* Content Skeleton */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <div className="h-4 bg-gray-200 dark:bg-white/10 rounded-md w-3/5" />
            <div className="h-4 bg-gray-200 dark:bg-white/10 rounded-md w-1/5" />
          </div>
          <div className="h-3 bg-gray-100 dark:bg-white/5 rounded-md w-full" />
          <div className="h-3 bg-gray-100 dark:bg-white/5 rounded-md w-4/5" />
        </div>

        {/* Footer info & CTA */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100 dark:border-white/5">
          <div className="h-6 bg-gray-200 dark:bg-white/10 rounded-md w-16" />
          <div className="h-8 w-20 bg-gray-200 dark:bg-white/10 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default FoodCardSkeleton;
