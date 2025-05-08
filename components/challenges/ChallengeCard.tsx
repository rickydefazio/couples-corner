'use client';

import { motion } from 'motion/react';

import CardBack from '@/components/challenges/CardBack';
import CardFront from '@/components/challenges/CardFront';
import { Challenge } from '@/components/challenges/ChallengeCollection';
import PremiumOverlay from '@/components/challenges/PremiumOverlay';
import { useCardFlip } from '@/hooks/useCardFlip';
interface ChallengeCardProps {
  challenge: Challenge;
}

// const sampleChallenge = {
//   id: '1',
//   title: 'Romantic Sunset Picnic',
//   backstory:
//     "In the hustle of daily life, it's easy to forget the simple joys of being together. This challenge invites you both to slow down, disconnect from the digital world, and reconnect with each other against the backdrop of a stunning sunset. Find a special spot, share a meal, and create memories that will last long after the sun dips below the horizon.",
//   duration: '3-4 hours',
//   supplies: [
//     { name: 'Picnic blanket', type: 'other' },
//     { name: 'Favorite foods and drinks', type: 'other' },
//     { name: 'Music player', type: 'music' },
//     { name: 'Transportation', type: 'car' },
//     { name: 'Camera/phone', type: 'other' },
//     { name: 'Candles (optional)', type: 'other' },
//   ],
//   instructions: [
//     'Research and choose a scenic location with a good view of the sunset.',
//     'Pack a special picnic with both of your favorite foods and drinks.',
//     'Prepare a playlist of songs that are meaningful to your relationship.',
//     'Arrive at your spot at least 30 minutes before sunset.',
//     'Set up your picnic space and create a cozy atmosphere.',
//     'During the picnic, take turns sharing three things you appreciate about each other.',
//     'Watch the sunset together, being fully present in the moment.',
//     'Take a selfie or photo together with the sunset in the background as a memory.',
//   ],
// };

export default function ChallengeCard({ challenge }: ChallengeCardProps) {
  const { isFlipped, isFlipping, handleFlip } = useCardFlip();
  const { locked } = challenge;

  const handleCardClick = () => {
    if (locked) return;
    handleFlip();
  };

  return (
    <motion.div
      className={`relative h-[474px] w-full max-w-sm rounded-xl perspective-midrange ${locked ? 'opacity-80' : ''} last:mx-auto last:sm:col-start-1 last:sm:col-end-3 last:lg:col-start-auto last:lg:col-end-auto`}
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

      {locked && <PremiumOverlay />}
    </motion.div>
  );
}
