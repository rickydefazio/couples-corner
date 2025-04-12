'use client';

import React from 'react';
import TimeBox from './TimeBox';
import { useTimeTracker } from '@/hooks/useTimeTracker';

interface TimeTrackerProps {
  startDate: string;
}

export default function TimeTracker({ startDate }: TimeTrackerProps) {
  const { timeData } = useTimeTracker(startDate);

  if (!timeData) return null;

  return (
    <div
      id='output'
      className='flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 mt-4'
    >
      <div className='w-1/3 md:w-auto lg:w-1/8 xl:w-1/8 flex justify-center p-1 sm:p-2'>
        <TimeBox value={timeData.years} label='Years' />
      </div>
      <div className='w-1/3 md:w-auto lg:w-1/8 xl:w-1/8 flex justify-center p-1 sm:p-2'>
        <TimeBox value={timeData.months} label='Months' />
      </div>
      <div className='w-1/3 md:w-auto lg:w-1/8 xl:w-1/8 flex justify-center p-1 sm:p-2'>
        <TimeBox value={timeData.days} label='Days' />
      </div>
      <div className='w-1/3 md:w-auto lg:w-1/8 xl:w-1/8 flex justify-center p-1 sm:p-2'>
        <TimeBox value={timeData.hours} label='Hours' />
      </div>
      <div className='w-1/3 md:w-auto lg:w-1/8 xl:w-1/8 flex justify-center p-1 sm:p-2'>
        <TimeBox value={timeData.minutes} label='Minutes' />
      </div>
      <div className='w-1/3 md:w-auto lg:w-1/8 xl:w-1/8 flex justify-center p-1 sm:p-2'>
        <TimeBox value={timeData.seconds} label='Seconds' />
      </div>
    </div>
  );
}
