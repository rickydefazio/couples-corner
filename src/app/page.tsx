'use client';

import React, { useEffect } from 'react';
import LoveHeader from '@/components/LoveHeader';
import TimeTracker from '@/components/CountdownTimer';
import AchievementSection from '@/components/AchievementSection';
import FloatingHearts from '@/components/FloatingHearts';
import { useTimeTracker } from '@/hooks/useCountdown';
import { useAchievements } from '@/hooks/useAchievements';

export default function Home() {
  const startDate = '2022-07-30T00:00:00'; // TODO: Get this from the user

  const { timeData, calculateTimeElapsed } = useTimeTracker(startDate);
  const { completedYears, updateAchievements } = useAchievements(startDate);

  const shareToSocialMedia = () => {
    // TODO: Implement this
  };

  useEffect(() => {
    updateAchievements();
  }, [updateAchievements]);

  useEffect(() => {
    calculateTimeElapsed();
    updateAchievements();

    const interval = setInterval(() => {
      calculateTimeElapsed();
      updateAchievements();
    }, 1000);

    return () => clearInterval(interval);
  }, [calculateTimeElapsed, updateAchievements]);

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] p-16 text-center'>
      <div className='max-w-[900px] mx-auto bg-white/90 rounded-2xl p-10 shadow-lg relative'>
        <FloatingHearts />

        <LoveHeader />

        <TimeTracker timeData={timeData} />

        <button
          onClick={shareToSocialMedia}
          className='bg-[#e74c3c] text-white px-6 py-2 text-base rounded-full font-bold mt-8 shadow-md transition-all hover:bg-[#c0392b] hover:-translate-y-1 hover:shadow-lg cursor-pointer'
          id='toggleBtn'
        >
          Share to Social Media
        </button>

        <AchievementSection completedYears={completedYears} />
      </div>

      <footer className='mt-8 text-xs text-gray-500'>
        Made with ❤️ for couples everywhere
      </footer>
    </div>
  );
}
