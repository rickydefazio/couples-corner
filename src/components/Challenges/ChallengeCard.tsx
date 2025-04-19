'use client';

import React from 'react';
import { Challenge } from '@/components/Challenges/ChallengeCollection';
import { useCardFlip } from '@/hooks/useCardFlip';
import CardContainer from './CardContainer';
import CardFront from './CardFront';
import CardBack from './CardBack';
import PremiumOverlay from './PremiumOverlay';

interface ChallengeCardProps {
  challenge: Challenge;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const { root, isFlipping, showDetails, handleFlip } = useCardFlip();
  const { locked } = challenge;

  const handleCardClick = () => {
    if (locked) return;
    handleFlip();
  };

  return (
    <CardContainer locked={locked ?? false}>
      <div
        ref={root}
        className="relative h-full w-full transition-transform duration-800 ease-in-out transform-3d"
      >
        <CardFront
          challenge={challenge}
          showDetails={showDetails}
          isFlipping={isFlipping}
          onCardClick={handleCardClick}
        />

        <CardBack
          challenge={challenge}
          showDetails={showDetails}
          isFlipping={isFlipping}
          onCardClick={handleCardClick}
        />
      </div>

      {locked && <PremiumOverlay />}
    </CardContainer>
  );
}
