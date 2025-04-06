import React from 'react';
import TimeBox from './TimeBox';

interface CountdownData {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished?: boolean;
}

interface CountdownTimerProps {
  countdownData: CountdownData | null;
}

export default function CountdownTimer({ countdownData }: CountdownTimerProps) {
  if (!countdownData) return null;

  if (countdownData.finished) {
    return (
      <h2 className='text-2xl font-bold text-[#e74c3c]'>
        Congratulations! You&apos;re free! 🎉
      </h2>
    );
  }

  return (
    <div id='output' className='flex flex-wrap justify-center gap-6 mt-4'>
      <TimeBox value={countdownData.years} label='Years' />
      <TimeBox value={countdownData.months} label='Months' />
      <TimeBox value={countdownData.days} label='Days' />
      <TimeBox value={countdownData.hours} label='Hours' />
      <TimeBox value={countdownData.minutes} label='Minutes' />
      <TimeBox value={countdownData.seconds} label='Seconds' />
    </div>
  );
}
