import React from 'react';

interface AchievementBadgeProps {
  year: number;
  unlocked: boolean;
}

export default function AchievementBadge({
  year,
  unlocked
}: AchievementBadgeProps) {
  return (
    <div
      id={`achievement-${year}`}
      className={`achievement-badge relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 xl:w-42 xl:h-42 bg-gray-100 rounded-full flex items-center justify-center shadow-md transition-all border-4 border-[#e74c3c] cursor-pointer overflow-hidden ${
        unlocked
          ? 'opacity-100 filter-none scale-105'
          : 'opacity-30 filter grayscale'
      } hover:-translate-y-1 hover:shadow-lg`}
      data-year={year}
    >
      <div className='achievement-badge-content flex flex-col items-center justify-center text-center w-full h-full p-2'>
        <div className='achievement-year text-xl xl:text-2xl font-bold text-color-primary leading-tight'>
          {year}
        </div>
        <div className='achievement-text text-xs xl:text-sm mt-1 text-gray-500'>
          {year === 1
            ? 'First Year'
            : year === 50
            ? 'Love of a Lifetime'
            : 'Years'}
        </div>
      </div>
    </div>
  );
}
