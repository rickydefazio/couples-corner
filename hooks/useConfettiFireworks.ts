'use client';

import confetti from 'canvas-confetti';
import { RefObject, useEffect, useRef } from 'react';

type ConfettiOptions = {
  particleCount?: number;
  spread?: number;
  colors?: string[];
  disableForReducedMotion?: boolean;
};

function randomInRange(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

/**
 * Hook to create a confetti effect when a trigger changes from false to true
 * Can be triggered multiple times by toggling the isTriggered value
 */
export function useConfettiFireworks(
  elementRef: RefObject<HTMLElement | null>,
  isTriggered: boolean,
  options: ConfettiOptions = {}
) {
  const prevTriggeredRef = useRef(false);

  useEffect(() => {
    // Detect rising edge: only trigger when isTriggered transitions from false to true
    const shouldTriggerConfetti = isTriggered && !prevTriggeredRef.current;

    // Update ref for next render
    prevTriggeredRef.current = isTriggered;

    // When isTriggered becomes false again, prevTriggeredRef will be updated,
    // allowing the effect to trigger again next time isTriggered becomes true
    if (!shouldTriggerConfetti || !elementRef.current) return;

    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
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
  }, [isTriggered, elementRef, options]);
}
