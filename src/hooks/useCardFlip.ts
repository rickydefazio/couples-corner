import { useState } from 'react';

export function useCardFlip() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isFlipping, setIsFlipping] = useState(false);

  const handleFlip = () => {
    if (isFlipping) return;

    setIsFlipping(true);
    setIsFlipped(!isFlipped);

    setTimeout(() => {
      setIsFlipping(false);
    }, 800);
  };

  return {
    isFlipped,
    isFlipping,
    handleFlip,
  };
}
