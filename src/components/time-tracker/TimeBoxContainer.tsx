'use client';

import { motion } from 'motion/react';

import TimeBox from '@/components/time-tracker/TimeBox';
import { useTimeTracking } from '@/hooks/useTimeTracking';

interface TimeTrackerProps {
  startDate: string;
}

export default function TimeBoxContainer({ startDate }: TimeTrackerProps) {
  const { dateTimeData } = useTimeTracking(startDate);

  const timeBoxes = [
    { value: dateTimeData?.years, label: 'Years' },
    { value: dateTimeData?.months, label: 'Months' },
    { value: dateTimeData?.days, label: 'Days' },
    { value: dateTimeData?.hours, label: 'Hours' },
    { value: dateTimeData?.minutes, label: 'Minutes' },
    { value: dateTimeData?.seconds, label: 'Seconds' },
  ];

  return (
    <motion.div
      className="flex flex-wrap justify-center gap-2 p-4 sm:gap-3 md:gap-4 xl:gap-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {timeBoxes.map((box, index) => (
        <TimeBox
          key={box.label}
          value={box.value}
          label={box.label}
          index={index}
        />
      ))}
    </motion.div>
  );
}
