'use client';

import React from 'react';
import { Challenge } from '@/components/Challenges/ChallengeCollection';
import { useCardFlip } from '@/hooks/useCardFlip';
import CardFront from "@/components/Challenges/CardFront";
import CardBack from "@/components/Challenges/CardBack";
import PremiumOverlay from "@/components/Challenges/PremiumOverlay";

interface ChallengeCardProps {
  challenge: Challenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const { isFlipped, isFlipping, handleFlip } = useCardFlip();
  const { locked } = challenge;

  const handleCardClick = () => {
    if (locked) return;
    handleFlip();
  };

  return (
    <div
      className={`relative h-[474px] w-full max-w-sm transition-transform duration-300 ease-in-out perspective-midrange hover:-translate-y-1 ${locked ? 'opacity-80' : ''} last:mx-auto last:sm:col-start-1 last:sm:col-end-3 last:lg:col-start-auto last:lg:col-end-auto`}
    >
      <div
        className={`relative h-full w-full transition-transform duration-800 ease-in-out transform-3d ${isFlipped && 'rotate-y-180'}`}
      >
        <CardFront
          challenge={challenge}
          showDetails={isFlipped}
          isFlipping={isFlipping}
          onCardClick={handleCardClick}
        />

        <CardBack
          challenge={challenge}
          showDetails={isFlipped}
          isFlipping={isFlipping}
          onCardClick={handleCardClick}
        />
      </div>

      {locked && <PremiumOverlay />}
    </div>
  );
}
