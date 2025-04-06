import React, { useEffect, useRef } from 'react';
import AchievementBadge from './AchievementBadge';

interface AchievementSectionProps {
  achievementsShown: boolean;
  toggleAchievements: () => void;
  completedYears: number;
}

const achievementMilestones = [1, 2, 3, 4, 5, 10, 15, 20, 25, 50];

export default function AchievementSection({
  achievementsShown,
  toggleAchievements,
  completedYears
}: AchievementSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (achievementsShown && sectionRef.current) {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [achievementsShown]);

  return (
    <div
      ref={sectionRef}
      className='achievements-section mt-12 pt-8 border-t border-dashed border-gray-300'
    >
      <h2
        id='achievements-title'
        className='text-4xl mb-6 leading-normal font-bold'
        style={{
          fontFamily: 'Pacifico, cursive',
          color: '#e74c3c',
          textShadow: '1px 1px 3px rgba(0,0,0,0.1)'
        }}
      >
        Our Love Journey
      </h2>
      <button
        onClick={toggleAchievements}
        className='bg-[#e74c3c] text-white px-6 py-2 text-base rounded-full font-bold mb-6 shadow-md transition-all hover:bg-[#c0392b] hover:-translate-y-1 hover:shadow-lg cursor-pointer'
        id='toggleAchievementsBtn'
      >
        {achievementsShown ? 'Hide Our Milestones' : 'Show Our Love Story'}
      </button>
      <div
        id='achievements-content'
        className={`${achievementsShown ? '' : 'hidden'}`}
      >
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
