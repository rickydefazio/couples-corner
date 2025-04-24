import { motion } from 'framer-motion';
import React from 'react';

import { DURATION, DELAY } from '@/utils/animation';

interface TimeBoxProps {
  value: number | undefined;
  label: string;
  index?: number;
}

const TimeBoxSkeleton = () => {
  return (
    <div className="flex w-1/3 flex-grow justify-center p-1 sm:flex-grow-0 sm:p-2 md:w-1/4 md:flex-grow-0 lg:w-1/8 lg:flex-grow xl:w-1/7">
      <div className="flex w-full min-w-[80px] flex-col items-center rounded-lg bg-white p-2 shadow-sm sm:min-w-[90px] sm:p-3 md:min-w-[100px] md:p-4">
        <div className="h-8 w-12 animate-pulse rounded bg-gray-200 sm:h-10 sm:w-16 lg:h-12 lg:w-20"></div>
        <div className="mt-1 h-4 w-16 animate-pulse rounded bg-gray-200 sm:mt-2"></div>
      </div>
    </div>
  );
};

export default function TimeBox({ value, label, index = 0 }: TimeBoxProps) {
  if (value === undefined) return <TimeBoxSkeleton />;

  return (
    <motion.div
      className="flex w-1/3 flex-grow justify-center p-1 sm:flex-grow-0 sm:p-2 md:w-1/4 md:flex-grow-0 lg:w-1/8 lg:flex-grow xl:w-1/7"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: DURATION.DEFAULT,
        delay: index * DELAY.SMALL,
        ease: 'easeOut',
      }}
    >
      <div className="flex w-full min-w-[80px] flex-col items-center rounded-lg bg-white p-2 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md sm:min-w-[90px] sm:p-2 md:min-w-[100px] md:p-3">
        <span
          className={`time text-3xl font-bold sm:text-4xl lg:text-5xl ${
            label === 'Years' || label === 'Months'
              ? 'text-primary'
              : 'text-gray-700'
          }`}
        >
          {value}
        </span>
        <span className="label mt-1 text-xs tracking-wider text-gray-700 uppercase sm:mt-2 sm:text-sm">
          {label}
        </span>
      </div>
    </motion.div>
  );
}
