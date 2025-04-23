'use client';

import React from 'react';
import TimeBox from '@/components/TimeTracker/TimeBox';
import { useTimeTracking } from '@/hooks/useTimeTracking';

interface TimeTrackerProps {
  startDate: string;
}

export default function TimeBoxContainer({ startDate }: TimeTrackerProps) {
  const { timeData } = useTimeTracking(startDate);

  if (!timeData) return null;

  return (
    <div className="mx-4 my-4 flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 xl:gap-2">
      <TimeBox value={timeData.years} label="Years" />
      <TimeBox value={timeData.months} label="Months" />
      <TimeBox value={timeData.days} label="Days" />
      <TimeBox value={timeData.hours} label="Hours" />
      <TimeBox value={timeData.minutes} label="Minutes" />
      <TimeBox value={timeData.seconds} label="Seconds" />
    </div>
  );
}
