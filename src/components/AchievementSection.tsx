'use client';

import React from 'react';
import AchievementBadge from './AchievementBadge';
import { useAchievements } from '@/hooks/useAchievements';

interface AchievementSectionProps {
  startDate: string;
}

const achievementMilestones = [1, 2, 3, 4, 5, 10, 15, 20, 25, 50];

export default function AchievementSection({
  startDate
}: AchievementSectionProps) {
  const { completedYears } = useAchievements(startDate);

  return (
    <div className='achievements-section mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8 border-t border-dashed border-gray-300'>
      <h2
        id='achievements-title'
        className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-2 leading-normal font-primary text-color-primary'
      >
        Our Love Journey
      </h2>

      <div id='achievements-content'>
        <p className='achievements-intro mb-6 sm:mb-8 text-gray-500 px-2'>
          Beautiful moments we&apos;ve shared together:
        </p>
        <div
          id='achievements-container'
          className='flex flex-wrap justify-center gap-4'
        >
          {achievementMilestones.map((year, index) => (
            <div key={index} className='flex justify-center'>
              <AchievementBadge year={year} unlocked={year <= completedYears} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
