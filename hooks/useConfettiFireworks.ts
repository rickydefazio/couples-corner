'use client';

import confetti from 'canvas-confetti';
import { RefObject, useCallback } from 'react';

type ConfettiOptions = {
  particleCount?: number;
  spread?: number;
  colors?: string[];
  disableForReducedMotion?: boolean;
};

function randomInRange(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export function useConfettiFireworks(
  buttonRef: RefObject<HTMLButtonElement | null>,
  durationInSeconds: number = 3,
  options: ConfettiOptions = {}
) {
  const triggerConfetti = useCallback(() => {
    if (!buttonRef.current) return;

    const durationInMs = durationInSeconds * 1000;
    const animationEnd = Date.now() + durationInMs;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / durationInMs);
      const scalar = 2;
      const hearts = confetti.shapeFromText({ text: '♥️', scalar });

      const customConfig = {
        shapes: [hearts],
        scalar,
        zIndex: 1000,
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        particleCount,
        disableForReducedMotion:
          options.disableForReducedMotion !== undefined
            ? options.disableForReducedMotion
            : true,
      };

      confetti({
        ...customConfig,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...customConfig,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);
  }, [buttonRef, durationInSeconds, options]);

  return triggerConfetti;
}
