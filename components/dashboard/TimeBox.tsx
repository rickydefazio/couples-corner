import { motion } from 'motion/react';
import { FC, memo } from 'react';

interface TimeBoxProps {
  value: number | undefined;
  label: string;
  index?: number;
}

const TimeBoxSkeleton = () => {
  return (
    <div className="flex justify-center px-1">
      <div className="flex w-[90px] flex-col items-center rounded-2xl bg-gradient-to-br from-white via-rose-50 to-pink-50 p-3 shadow-lg sm:w-[110px] sm:p-4 md:w-[130px] md:p-5 lg:w-[150px] lg:p-6 xl:w-[170px] xl:p-7">
        <div className="h-6 w-8 animate-pulse rounded bg-slate-200 sm:h-8 sm:w-10 md:h-10 md:w-12 lg:h-12 lg:w-16 xl:h-14 xl:w-18"></div>
        <div className="mt-2 h-3 w-8 animate-pulse rounded bg-slate-200 sm:h-3 sm:w-10 md:h-4 md:w-12 lg:h-4 lg:w-14"></div>
      </div>
    </div>
  );
};

const TimeBox: FC<TimeBoxProps> = ({
  value,
  label,
  index = 0,
}: TimeBoxProps) => {
  if (value === undefined) return <TimeBoxSkeleton />;

  return (
    <motion.div
      className="flex justify-center px-1"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
        ease: 'easeOut',
      }}
    >
      <div className="group flex w-[90px] flex-col items-center rounded-2xl bg-gradient-to-br from-white via-rose-50 to-pink-50 p-3 shadow-lg ring-1 ring-rose-100/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-rose-200/25 hover:ring-rose-200/75 sm:w-[110px] sm:p-4 md:w-[130px] md:p-5 lg:w-[150px] lg:p-6 xl:w-[170px] xl:p-7">
        <span
          className={`time text-xl font-bold transition-colors duration-300 group-hover:scale-110 sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl ${
            label === 'Years' || label === 'Months'
              ? 'text-primary group-hover:text-rose-600'
              : 'text-slate-700 group-hover:text-slate-800'
          }`}
        >
          {value}
        </span>
        <span className="label mt-1 text-[10px] font-medium tracking-widest text-slate-600 uppercase transition-colors duration-300 group-hover:text-slate-700 sm:mt-2 sm:text-xs md:text-sm lg:text-base xl:text-lg">
          {label}
        </span>
      </div>
    </motion.div>
  );
};

export default memo(TimeBox);
