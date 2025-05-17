import { NotebookPen } from 'lucide-react';

interface AnniversaryBadgeProps {
  year: number;
  unlocked: boolean;
  hasEntry: boolean;
  onClick?: (year: number) => void;
}

export default function AnniversaryBadge({
  year,
  unlocked,
  hasEntry,
  onClick,
}: AnniversaryBadgeProps) {
  return (
    <button
      onClick={() => unlocked && onClick?.(year)}
      className={`group relative flex items-center justify-center overflow-hidden rounded-full border-2 ${unlocked ? 'border-primary' : 'border-slate-300'} h-20 w-20 shadow-md transition-all duration-300 md:h-24 md:w-24 ${
        unlocked
          ? 'cursor-pointer bg-red-100/50 opacity-100 filter-none hover:-translate-y-1 hover:shadow-lg active:scale-100'
          : 'animate-pulse cursor-not-allowed bg-slate-100 opacity-30 grayscale filter'
      } `}
      data-year={year}
      aria-label={`${year} ${year === 1 ? 'Year' : 'Years'} Milestone ${unlocked ? 'Unlocked' : 'Locked'}`}
      type="button"
      disabled={!unlocked}
    >
      {unlocked && hasEntry && (
        <div
          className="bg-primary absolute top-0.5 left-1/2 z-20 h-2 w-2 -translate-x-1/2 rounded-full"
          aria-hidden="true"
        />
      )}
      {unlocked && (
        <span className="absolute inset-0 z-10 hidden items-center justify-center bg-white/80 group-hover:flex">
          <NotebookPen size={24} className="text-primary" />
        </span>
      )}
      {!unlocked && (
        <span className="absolute inset-0 z-10 hidden items-center justify-center bg-white/80 group-hover:flex">
          Coming Soon
        </span>
      )}
      <div className="flex h-full w-full flex-col items-center justify-center p-2 text-center transition-opacity group-hover:opacity-40">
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
