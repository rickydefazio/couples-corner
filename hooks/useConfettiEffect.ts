'use client';

import confetti from 'canvas-confetti';
import { RefObject, useEffect, useRef } from 'react';

type ConfettiOptions = {
  particleCount?: number;
  spread?: number;
  colors?: string[];
  disableForReducedMotion?: boolean;
};

/**
 * Hook to create a confetti effect when a trigger changes from false to true
 * Can be triggered multiple times by toggling the isTriggered value
 */
export function useConfettiEffect(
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

    const element = elementRef.current;

    const scalar = 2;
    const hearts = confetti.shapeFromText({ text: '❤️', scalar });

    const rect = element.getBoundingClientRect();
    const elementCenter = rect.left + rect.width / 2;

    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    const xOrigin = elementCenter / windowWidth;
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
  }, [isTriggered, elementRef, options]);
}
