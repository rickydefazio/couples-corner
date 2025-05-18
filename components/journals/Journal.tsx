import { BookOpen, Pencil } from 'lucide-react';
import { motion } from 'motion/react';

interface JournalProps {
  year: number;
  unlocked: boolean;
  hasEntry: boolean;
  onClick?: (year: number) => void;
}

export default function Journal({
  year,
  unlocked,
  hasEntry,
  onClick,
}: JournalProps) {
  return (
    <motion.button
      onClick={() => unlocked && onClick?.(year)}
      whileHover={unlocked ? { rotateY: 10, scale: 1.05 } : {}}
      className={`group relative flex h-28 w-24 flex-col overflow-hidden rounded-r-lg border-l-8 drop-shadow-md md:h-32 md:w-28 ${
        unlocked
          ? 'border-l-primary cursor-pointer bg-white opacity-100 filter-none hover:drop-shadow-lg'
          : 'cursor-not-allowed border-l-slate-300 bg-slate-100 opacity-40 grayscale filter'
      }`}
      data-year={year}
      aria-label={`${year} ${year === 1 ? 'Year' : 'Years'} Journal ${unlocked ? 'Unlocked' : 'Locked'}`}
      type="button"
      disabled={!unlocked}
    >
      {/* Bookmark indicator for entries */}
      {unlocked && hasEntry && (
        <div
          className="bg-primary absolute top-0 right-2 z-20 h-7 w-4 rounded-b-sm shadow-sm"
          aria-hidden="true"
        />
      )}

      {/* Journal cover texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/leather-texture.png')" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-transparent to-black/5" />

      {/* Journal binding/spine effect */}
      <div className="absolute top-0 left-0 h-full w-1 bg-gradient-to-r from-black/10 to-transparent" />

      {/* Edit overlay on hover */}
      {unlocked && (
        <div className="absolute inset-0 z-10 hidden flex-col items-center justify-center gap-2 bg-white/90 group-hover:flex">
          <Pencil size={20} className="text-primary" />
          <span className="text-primary-dark text-xs font-medium">
            Edit Journal
          </span>
        </div>
      )}

      {!unlocked && (
        <div className="absolute inset-0 z-10 hidden items-center justify-center bg-white/90 group-hover:flex">
          <span className="text-xs font-medium text-slate-500">
            Coming Soon
          </span>
        </div>
      )}

      {/* Journal cover content */}
      <div className="mt-3 flex w-full flex-1 flex-col items-center justify-center p-2 text-center">
        <BookOpen
          size={16}
          className={`mb-1 ${unlocked ? 'text-primary' : 'text-slate-400'}`}
        />
        <div
          className={`text-xl leading-tight font-bold ${
            unlocked ? 'text-primary' : 'text-slate-400'
          }`}
        >
          {year}
        </div>
        <div
          className={`mt-1 text-xs ${unlocked ? 'text-primary-dark' : 'text-slate-400'} xl:text-sm`}
        >
          {year === 1 ? 'Year' : 'Years'}
        </div>
      </div>

      {/* Journal pages effect */}
      <div className="absolute right-0 bottom-0 h-full w-1 bg-gradient-to-l from-black/10 to-transparent" />
    </motion.button>
  );
}
