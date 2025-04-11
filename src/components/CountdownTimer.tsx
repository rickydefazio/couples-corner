'use client';

import React from 'react';
import TimeBox from './TimeBox';
import { useTimeTracker } from '@/hooks/useCountdown';

interface TimeTrackerProps {
  startDate: string;
}

export default function TimeTracker({ startDate }: TimeTrackerProps) {
  const { timeData } = useTimeTracker(startDate);

  if (!timeData) return null;

  return (
    <div id='output' className='flex flex-wrap justify-center gap-6 mt-4'>
      <TimeBox value={timeData.years} label='Years' />
      <TimeBox value={timeData.months} label='Months' />
      <TimeBox value={timeData.days} label='Days' />
      <TimeBox value={timeData.hours} label='Hours' />
      <TimeBox value={timeData.minutes} label='Minutes' />
      <TimeBox value={timeData.seconds} label='Seconds' />
    </div>
  );
}
