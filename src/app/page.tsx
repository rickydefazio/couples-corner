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
        className="bg-primary hover:bg-primary-dark mt-6 cursor-pointer rounded-full px-4 py-2 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-1 hover:shadow-lg sm:mt-8 sm:px-6 sm:text-base"
        id="toggleBtn"
      >
        Share Our Love Story
      </button>

      <AchievementSection startDate={startDate} />
    </>
  );
}
