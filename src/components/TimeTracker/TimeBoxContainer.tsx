'use client';

import { motion } from 'framer-motion';
import React from 'react';

import TimeBox from '@/components/TimeTracker/TimeBox';
import { useTimeTracking } from '@/hooks/useTimeTracking';

interface TimeTrackerProps {
  startDate: string;
}

export default function TimeBoxContainer({ startDate }: TimeTrackerProps) {
  const { timeData } = useTimeTracking(startDate);

  const timeBoxes = [
    { value: timeData?.years, label: 'Years' },
    { value: timeData?.months, label: 'Months' },
    { value: timeData?.days, label: 'Days' },
    { value: timeData?.hours, label: 'Hours' },
    { value: timeData?.minutes, label: 'Minutes' },
    { value: timeData?.seconds, label: 'Seconds' },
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
