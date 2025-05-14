'use client';

import { motion } from 'motion/react';

import CardBack from '@/components/challenges/CardBack';
import CardFront from '@/components/challenges/CardFront';
import PremiumOverlay from '@/components/challenges/PremiumOverlay';
import { type ChallengeType } from '@/data/challenges';
import { useCardFlip } from '@/hooks/useCardFlip';

interface ChallengeCardProps {
  challenge: ChallengeType;
}

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const { isFlipped, isFlipping, handleFlip } = useCardFlip();
  const { isPremium } = challenge;

  const handleCardClick = () => {
    // TODO: Use membership status and whether the challenge is premium to determine if the card should be clickable
    if (isPremium) return;
    handleFlip();
  };

  return (
    <motion.div
      className={`relative h-[474px] w-full max-w-sm rounded-xl perspective-midrange ${isPremium ? 'opacity-80' : ''} last:mx-auto last:sm:col-start-1 last:sm:col-end-3 last:lg:col-start-auto last:lg:col-end-auto`}
      variants={{
        hidden: {
          opacity: 0,
          y: 20,
        },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: [0.4, 0, 0.2, 1],
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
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
      {/* TODO: Use membership status and whether the challenge is premium to determine if the card should be locked */}
      {isPremium && <PremiumOverlay />}
    </motion.div>
  );
}
