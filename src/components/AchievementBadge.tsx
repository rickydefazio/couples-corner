interface AchievementBadgeProps {
  year: number;
  unlocked: boolean;
}

export default function AchievementBadge({
  year,
  unlocked,
}: AchievementBadgeProps) {
  return (
    <div
      id={`achievement-${year}`}
      className={`achievement-badge border-primary relative flex h-24 w-24 cursor-pointer items-center justify-center overflow-hidden rounded-full border-4 bg-gray-100 shadow-md transition-all sm:h-28 sm:w-28 md:h-32 md:w-32 lg:h-40 lg:w-40 xl:h-42 xl:w-42 ${
        unlocked
          ? 'scale-105 opacity-100 filter-none'
          : 'opacity-30 grayscale filter'
      } hover:-translate-y-1 hover:shadow-lg`}
      data-year={year}
    >
      <div className="achievement-badge-content flex h-full w-full flex-col items-center justify-center p-2 text-center">
        <div className="achievement-year text-primary text-xl leading-tight font-bold xl:text-2xl">
          {year}
        </div>
        <div className="achievement-text text-secondary mt-1 text-xs xl:text-sm">
          {year === 1
            ? 'First Year'
            : year === 50
              ? 'Love of a Lifetime'
              : 'Years'}
        </div>
        {unlocked && <div className="text-primary">❤️</div>}
      </div>
    </div>
  );
}
