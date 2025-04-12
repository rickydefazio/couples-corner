import AchievementSection from '@/components/AchievementSection';
import TimeTracker from '@/components/CountdownTimer';
import FloatingHearts from '@/components/FloatingHearts';
import LoveHeader from '@/components/LoveHeader';
import React from 'react';

export default function Home() {
  const startDate = '2022-07-30T00:00:00'; // TODO: Get this from the user

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] p-16 text-center'>
      <div className='max-w-[900px] mx-auto bg-white/90 rounded-2xl p-10 shadow-lg relative'>
        <FloatingHearts />

        <LoveHeader />

        {/* TODO: Move TimeTracker and button should be in a Card component */}
        <TimeTracker startDate={startDate} />
        <button
          className='bg-[#e74c3c] text-white px-6 py-2 text-base rounded-full font-bold mt-8 shadow-md transition-all hover:bg-[#c0392b] hover:-translate-y-1 hover:shadow-lg cursor-pointer'
          id='toggleBtn'
        >
          Share to Social Media
        </button>
        <AchievementSection startDate={startDate} />
      </div>

      <footer className='mt-8 text-xs text-gray-500'>
        Made with ❤️ for <span className='font-bold'>couples</span> everywhere
      </footer>
    </div>
  );
}
