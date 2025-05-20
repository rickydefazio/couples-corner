import { BookHeart, Bookmark, BookOpen, LockIcon } from 'lucide-react';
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
      whileHover={unlocked ? { rotateY: 10, rotateZ: 1, scale: 1.05 } : {}}
      whileTap={unlocked ? { scale: 0.98 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      className={`group border-l-primary-dark relative z-10 flex h-28 w-24 flex-col overflow-hidden rounded-r-lg border-l-8 drop-shadow-md md:h-32 md:w-28 ${
        unlocked
          ? 'cursor-pointer hover:drop-shadow-lg'
          : 'animate-pulse cursor-not-allowed bg-slate-100 opacity-60 hover:border-l-black'
      }`}
      data-year={year}
      aria-label={`${year} ${year === 1 ? 'Year' : 'Years'} Journal ${unlocked ? 'Unlocked' : 'Locked'}`}
      type="button"
      disabled={!unlocked}
    >
      {/* Bookmark indicator for entries */}
      {unlocked && hasEntry && (
        <div className="absolute -top-1 right-2 z-20" aria-hidden="true">
          <Bookmark
            size={22}
            fill="currentColor"
            className="text-primary-dark drop-shadow-sm"
          />
        </div>
      )}

      {/* Journal cover texture */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-80"
        style={{ backgroundImage: "url('/leather-texture.png')" }}
      />

      {/* Page edges effect */}
      <div className="absolute top-0 right-0 bottom-0 w-[3px] bg-gradient-to-l from-white/90 to-white/40"></div>

      {/* Edit overlay on hover */}
      {unlocked && (
        <div className="absolute inset-0 z-10 hidden flex-col items-center justify-center gap-2 bg-white/60 backdrop-blur-xs transition-all duration-200 group-hover:flex">
          <BookOpen size={20} className="text-primary drop-shadow-sm" />
          <span className="text-primary-dark text-xs font-medium tracking-wide">
            View/Edit Journal
          </span>
        </div>
      )}

      {!unlocked && (
        <div className="absolute inset-0 z-10 hidden items-center justify-center bg-white/90 backdrop-blur-xs group-hover:flex">
          <span className="text-base font-medium tracking-wide text-slate-700">
            <LockIcon />
          </span>
        </div>
      )}

      {/* Journal cover content */}
      <div className="mt-3 flex w-full flex-1 flex-col items-center justify-center p-2 text-center">
        <BookHeart
          size={18}
          className={`mb-1 ${unlocked ? 'text-primary-dark drop-shadow-sm' : 'text-black'}`}
        />
        <div
          className={`text-xl leading-tight font-bold sm:text-2xl ${
            unlocked ? 'text-slate-200 drop-shadow-md' : 'text-black'
          }`}
        >
          {year}
        </div>
        <div
          className={`mt-1 text-sm font-medium ${unlocked ? 'text-slate-200 drop-shadow-sm' : 'text-black'}`}
        >
          {year === 1 ? 'Year' : 'Years'}
        </div>
      </div>
    </motion.button>
  );
}
