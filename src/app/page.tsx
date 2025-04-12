import AchievementSection from '@/components/AchievementSection';
import TimeTracker from '@/components/TimeTracker';
import FloatingHearts from '@/components/FloatingHearts';
import LoveHeading from '@/components/LoveHeading';
import React from 'react';

export default function Home() {
  const startDate = '2022-07-30T00:00:00'; // TODO: Get this from the user

  return (
    <>
      <FloatingHearts />

      <LoveHeading />

      {/* TODO: Create a Card component to put TimeTracker and button in */}
      <TimeTracker startDate={startDate} />

      <button
        className='bg-[#e74c3c] text-white px-4 sm:px-6 py-2 text-sm sm:text-base rounded-full font-bold mt-6 sm:mt-8 shadow-md transition-all hover:bg-[#c0392b] hover:-translate-y-1 hover:shadow-lg cursor-pointer'
        id='toggleBtn'
      >
        Share to Social Media
      </button>

      <AchievementSection startDate={startDate} />
    </>
  );
}
