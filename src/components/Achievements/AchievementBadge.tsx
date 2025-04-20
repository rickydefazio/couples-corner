interface AchievementBadgeProps {
  year: number;
  unlocked: boolean;
}

export default function AchievementBadge({
  year,
  unlocked,
}: AchievementBadgeProps) {
  return (
    <button
      id={`achievement-${year}`}
      className={`border-primary relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 bg-gray-100 shadow-md transition-all ${
        unlocked
          ? 'border-primary scale-105 cursor-pointer border-3 bg-red-100/50 opacity-100 filter-none'
          : 'cursor-not-allowed opacity-30 grayscale filter'
      } hover:-translate-y-1 hover:shadow-lg active:scale-100`}
      data-year={year}
      aria-label={`${year} ${year === 1 ? 'Year' : 'Years'} Achievement ${unlocked ? 'Unlocked' : 'Locked'}`}
      type="button"
    >
      <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center">
        <div
          className={`text-primary text-xl leading-tight font-bold xl:text-2xl ${
            unlocked && 'text-primary'
          }`}
        >
          {year}
        </div>
        <div
          className={`mt-1 text-xs ${unlocked && 'text-primary-dark'} xl:text-sm`}
        >
          {year === 1 ? 'Year' : 'Years'}
        </div>
      </div>
    </button>
  );
}
