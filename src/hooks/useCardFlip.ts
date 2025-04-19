'use client';

import { useRef, useEffect, useState } from 'react';
import { animate, createScope, type Scope } from 'animejs';

interface UseCardFlipOptions {
  duration?: number;
  easing?: string;
}

interface UseCardFlipReturn {
  root: React.RefObject<HTMLDivElement | null>;
  isFlipping: boolean;
  showDetails: boolean;
  handleFlip: () => void;
  resetFlip: () => void;
}

export function useCardFlip({
  duration = 300,
  easing = 'easeInOutQuad',
}: UseCardFlipOptions = {}): UseCardFlipReturn {
  const [showDetails, setShowDetails] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const scope = useRef<Scope | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const node = root.current;
    scope.current = createScope().add((scope) => {
      scope.add('flipToBack', () => {
        animate(node, {
          rotateY: '180deg',
          duration,
          easing,
        });
      });

      scope.add('flipToFront', () => {
        animate(node, {
          rotateY: '0deg',
          duration,
          easing,
        });
      });
    });

    return () => scope.current?.revert();
  }, [duration, easing]);

  const handleFlip = () => {
    if (isFlipping || !scope.current?.methods) return;

    setIsFlipping(true);

    if (!showDetails) {
      scope.current.methods.flipToBack();

      setTimeout(() => {
        setShowDetails(true);
        setIsFlipping(false);
      }, duration);
    } else {
      scope.current.methods.flipToFront();

      setTimeout(() => {
        setShowDetails(false);
        setIsFlipping(false);
      }, duration);
    }
  };

  const resetFlip = () => {
    if (showDetails && !isFlipping && scope.current?.methods) {
      setIsFlipping(true);
      scope.current.methods.flipToFront();

      setTimeout(() => {
        setShowDetails(false);
        setIsFlipping(false);
      }, duration);
    }
  };

  return {
    root,
    isFlipping,
    showDetails,
    handleFlip,
    resetFlip,
  };
}
