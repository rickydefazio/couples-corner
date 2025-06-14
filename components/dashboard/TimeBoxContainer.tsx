'use client';

import { motion } from 'motion/react';

import TimeBox from '@/components/dashboard/TimeBox';
import { useTimeTracking } from '@/hooks/useTimeTracking';
import { cn } from '@/lib/utils';

export default function TimeBoxContainer({
  relationshipStartDate,
}: {
  relationshipStartDate: string;
}) {
  const { dateTimeData } = useTimeTracking(relationshipStartDate);

  const timeBoxes = [
    { value: dateTimeData?.years, label: 'Years' },
    { value: dateTimeData?.months, label: 'Months' },
    { value: dateTimeData?.days, label: 'Days' },
    { value: dateTimeData?.hours, label: 'Hours' },
    { value: dateTimeData?.minutes, label: 'Minutes' },
  ];

  return (
    <motion.div
      className="flex justify-center gap-2 p-4 sm:gap-3 sm:p-6 md:gap-4 md:p-8 lg:gap-6 lg:p-10 xl:gap-8 xl:p-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {timeBoxes.map((box, index) => (
        <div
          key={box.label}
          className={cn({
            'hidden lg:block': box.label === 'Minutes',
            'hidden sm:block': box.label === 'Hours',
          })}
        >
          <TimeBox value={box.value} label={box.label} index={index} />
        </div>
      ))}
    </motion.div>
  );
}
