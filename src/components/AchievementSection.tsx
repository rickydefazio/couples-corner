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
    <div className='achievements-section mt-12 pt-8 border-t border-dashed border-gray-300'>
      <h2
        id='achievements-title'
        className='text-4xl mb-6 leading-normal primary-font primary-color'
      >
        Our Love Journey
      </h2>

      <div id='achievements-content'>
        <p className='achievements-intro mb-8 text-gray-500'>
          Beautiful moments we&apos;ve shared together:
        </p>
        <div
          id='achievements-container'
          className='flex flex-wrap justify-center gap-4 max-w-2xl mx-auto'
        >
          {achievementMilestones.map((year, index) => (
            <AchievementBadge
              key={index}
              year={year}
              unlocked={year <= completedYears}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
