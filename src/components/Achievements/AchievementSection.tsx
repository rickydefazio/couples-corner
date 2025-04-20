'use client';

import React from 'react';
import AchievementBadge from './AchievementBadge';
import { useAchievements } from '@/hooks/useAchievements';

interface AchievementSectionProps {
  startDate: string;
}

const achievementMilestones = new Array(50)
  .fill(0)
  .map((_, index) => index + 1);

export default function AchievementSection({
  startDate,
}: AchievementSectionProps) {
  const { completedYears } = useAchievements(startDate);

  return (
    <section className="mt-8 pt-6 sm:mt-10 sm:pt-8 md:mt-12">
      <h2
        id="achievements-title"
        className="font-primary text-primary mb-4 text-center text-4xl leading-normal sm:text-5xl md:mb-6"
      >
        Our Love Journey
      </h2>

      <section id="achievements-content">
        <p className="mb-8 px-2 text-center text-gray-500 italic sm:mb-10 sm:text-lg lg:mb-12">
          &quot;Beautiful moments we&apos;ve shared together&quot;
        </p>

        <div className="to-primary/10 mx-auto mb-16 max-w-3xl rounded-xl bg-gradient-to-br from-white p-6 text-center shadow-md">
          <p className="mb-4 text-gray-700">
            <span className="font-bold">A lifetime in love</span> is a
            collection of ordinary days made extraordinary by the person we
            choose to share them with.
          </p>
          <p className="text-primary-dark mb-4 font-bold">
            Forever begins with a single moment —{' '}
            <span className="italic">capture it.</span>
          </p>
        </div>
        <div
          id="achievements-container"
          className="flex flex-wrap justify-center gap-4"
        >
          {achievementMilestones.map((year, index) => (
            <div key={index} className="flex justify-center">
              <AchievementBadge year={year} unlocked={year <= completedYears} />
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
