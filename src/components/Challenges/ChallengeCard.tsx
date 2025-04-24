'use client';

import { motion } from 'framer-motion';

import CardBack from '@/components/Challenges/CardBack';
import CardFront from '@/components/Challenges/CardFront';
import { Challenge } from '@/components/Challenges/ChallengeCollection';
import PremiumOverlay from '@/components/Challenges/PremiumOverlay';
import { useCardFlip } from '@/hooks/useCardFlip';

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
    <motion.div
      className={`relative h-[474px] w-full max-w-sm perspective-midrange ${locked ? 'opacity-80' : ''} last:mx-auto last:sm:col-start-1 last:sm:col-end-3 last:lg:col-start-auto last:lg:col-end-auto`}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      <motion.div
        className="relative h-full w-full transform-3d"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
          flipDuration: 0.3,
        }}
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
      </motion.div>

      {locked && <PremiumOverlay />}
    </motion.div>
  );
}
