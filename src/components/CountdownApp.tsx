'use client';

import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import CountdownHeader from './CountdownHeader';
import CountdownTimer from './CountdownTimer';
import AchievementSection from './AchievementSection';
import FloatingHearts from './FloatingHearts';
import { useCountdown } from '@/hooks/useCountdown';
import { useAchievements } from '@/hooks/useAchievements';

export default function CountdownApp() {
  const [countdownStarted, setCountdownStarted] = useState(false);
  const [achievementsShown, setAchievementsShown] = useState(false);

  const targetDateStr = '07/30/2072';
  const startDateStr = '07/30/2022';

  const { countdownData, calculateCountdown } = useCountdown(targetDateStr);
  const { completedYears, updateAchievements } = useAchievements(startDateStr);

  const toggleCountdown = () => {
    setCountdownStarted(prev => !prev);
  };

  const toggleAchievements = () => {
    setAchievementsShown(prev => !prev);
  };

  useEffect(() => {
    // Only set up the interval if countdown is started
    if (!countdownStarted) return;

    // Initial calculation
    calculateCountdown();
    updateAchievements();

    // Set up interval for updates
    const interval = setInterval(() => {
      calculateCountdown();
      updateAchievements();
    }, 1000);

    // Clean up interval on unmount or when dependencies change
    return () => clearInterval(interval);
  }, [countdownStarted, calculateCountdown, updateAchievements]);

  useEffect(() => {
    // Trigger confetti when achievements are revealed
    if (achievementsShown && typeof window !== 'undefined') {
      const button = document.getElementById('toggleAchievementsBtn');
      if (button) {
        const rect = button.getBoundingClientRect();
        const buttonCenter = rect.left + rect.width / 2;
        const xOrigin = buttonCenter / window.innerWidth;
        const customConfig = {
          particleCount: 100,
          spread: 70,
          origin: { y: rect.bottom / window.innerHeight, x: xOrigin },
          colors: ['#e74c3c', '#ff88a1', '#ff5a79', '#ff9494', '#ffc0cb'],
          zIndex: 1000,
          disableForReducedMotion: true
        };
        confetti(customConfig);
        setTimeout(() => {
          confetti({
            ...customConfig,
            particleCount: 50,
            spread: 60,
            origin: {
              y: (rect.top + rect.height / 2) / window.innerHeight,
              x: xOrigin
            }
          });
        }, 300);
      }
    }
  }, [achievementsShown]);

  return (
    <div className='opacity-90 min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] p-8 text-center'>
      <div className='max-w-[900px] mx-auto bg-white/90 rounded-2xl p-10 shadow-lg relative overflow-hidden'>
        <CountdownHeader />

        <button
          onClick={toggleCountdown}
          className='bg-[#e74c3c] text-white px-6 py-2 text-base rounded-full font-bold mb-8 shadow-md transition-all hover:bg-[#c0392b] hover:-translate-y-1 hover:shadow-lg cursor-pointer'
          id='toggleBtn'
        >
          {countdownStarted ? 'Hide My Fate' : 'Show My Remaining Sentence'}
        </button>

        {countdownStarted && <CountdownTimer countdownData={countdownData} />}

        <AchievementSection
          achievementsShown={achievementsShown}
          toggleAchievements={toggleAchievements}
          completedYears={completedYears}
        />

        <FloatingHearts />
      </div>

      <footer className='mt-8 text-xs text-gray-500'>
        Made with ❤️ (and mild concern)
      </footer>
    </div>
  );
}
