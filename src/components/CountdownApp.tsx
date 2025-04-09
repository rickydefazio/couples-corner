'use client';

import React, { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import LoveHeader from './LoveHeader';
import TimeTracker from './CountdownTimer';
import AchievementSection from './AchievementSection';
import FloatingHearts from './FloatingHearts';
import { useTimeTracker } from '@/hooks/useCountdown';
import { useAchievements } from '@/hooks/useAchievements';

interface LoveTimerAppProps {
  startDate: string;
}

export default function LoveTimerApp({ startDate }: LoveTimerAppProps) {
  const [timerActive, setTimerActive] = useState(false);
  const [achievementsShown, setAchievementsShown] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { timeData, calculateTimeElapsed } = useTimeTracker(startDate);
  const { completedYears, updateAchievements } = useAchievements(startDate);

  useEffect(() => {
    updateAchievements();
  }, [updateAchievements]);

  const toggleTimer = () => {
    setTimerActive(prev => !prev);
  };

  const toggleAchievements = () => {
    if (!timerActive) {
      updateAchievements();
    }
    setAchievementsShown(prev => !prev);
  };

  useEffect(() => {
    // Only set up the interval if timer is active
    if (!timerActive) return;

    // Initial calculation
    calculateTimeElapsed();
    updateAchievements();

    // Set up interval for updates
    const interval = setInterval(() => {
      calculateTimeElapsed();
      updateAchievements();
    }, 1000);

    // Clean up interval on unmount or when dependencies change
    return () => clearInterval(interval);
  }, [timerActive, calculateTimeElapsed, updateAchievements]);

  useEffect(() => {
    // Trigger confetti when achievements are revealed
    if (achievementsShown) {
      const button = buttonRef.current;

      if (button) {
        const rect = button.getBoundingClientRect();
        const buttonCenter = rect.left + rect.width / 2;

        // Only access window APIs on client side
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;

        const xOrigin = buttonCenter / windowWidth;
        const customConfig = {
          particleCount: 100,
          spread: 70,
          origin: { y: rect.bottom / windowHeight, x: xOrigin },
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
              y: (rect.top + rect.height / 2) / windowHeight,
              x: xOrigin
            }
          });
        }, 300);
      }
    }
  }, [achievementsShown]);

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#f5f7fa] to-[#c3cfe2] p-8 text-center'>
      <div className='max-w-[900px] mx-auto bg-white/90 rounded-2xl p-10 shadow-lg relative'>
        <FloatingHearts />

        <LoveHeader />

        <button
          ref={buttonRef}
          onClick={toggleTimer}
          className='bg-[#e74c3c] text-white px-6 py-2 text-base rounded-full font-bold mb-8 shadow-md transition-all hover:bg-[#c0392b] hover:-translate-y-1 hover:shadow-lg cursor-pointer'
          id='toggleBtn'
        >
          {timerActive
            ? 'Hide Our Love Timer'
            : 'Show Time Since We Fell in Love'}
        </button>

        {timerActive && <TimeTracker timeData={timeData} />}

        <AchievementSection
          achievementsShown={achievementsShown}
          toggleAchievements={toggleAchievements}
          completedYears={completedYears}
        />
      </div>

      <footer className='mt-8 text-xs text-gray-500'>
        Made with ❤️ since 2025
      </footer>
    </div>
  );
}
