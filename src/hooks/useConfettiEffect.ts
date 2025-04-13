'use client';

import { useEffect, RefObject, useRef } from 'react';
import confetti from 'canvas-confetti';

type ConfettiOptions = {
  particleCount?: number;
  spread?: number;
  colors?: string[];
  disableForReducedMotion?: boolean;
};

export function useConfettiEffect(
  buttonRef: RefObject<HTMLElement | null>,
  isTriggered: boolean,
  options: ConfettiOptions = {},
) {
  const prevTriggeredRef = useRef(false);

  useEffect(() => {
    const shouldTriggerConfetti = isTriggered && !prevTriggeredRef.current;

    // Update ref for next render
    prevTriggeredRef.current = isTriggered;

    if (!shouldTriggerConfetti || !buttonRef.current) return;

    const button = buttonRef.current;

    const scalar = 2;
    const hearts = confetti.shapeFromText({ text: '❤️', scalar });

    const rect = button.getBoundingClientRect();
    const buttonCenter = rect.left + rect.width / 2;

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const xOrigin = buttonCenter / windowWidth;
    const customConfig = {
      shapes: [hearts],
      scalar,
      particleCount: options.particleCount || 100,
      spread: options.spread || 70,
      origin: { y: rect.bottom / windowHeight, x: xOrigin },
      colors: options.colors || [
        '#e74c3c',
        '#ff88a1',
        '#ff5a79',
        '#ff9494',
        '#ffc0cb',
      ],
      zIndex: 1000,
      disableForReducedMotion:
        options.disableForReducedMotion !== undefined
          ? options.disableForReducedMotion
          : true,
    };

    confetti(customConfig);
  }, [isTriggered, buttonRef, options]);
}
