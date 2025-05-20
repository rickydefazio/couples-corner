import { motion } from 'motion/react';

import CardBack from '@/components/quests/CardBack';
import CardFront from '@/components/quests/CardFront';
import PremiumOverlay from '@/components/quests/PremiumOverlay';
import { type QuestType } from '@/data/quests';
import { useCardFlip } from '@/hooks/useCardFlip';

interface QuestCardProps {
  quest: QuestType;
}

export default function ChallengeCard({ quest }: QuestCardProps) {
  const { isFlipped, isFlipping, handleFlip } = useCardFlip();
  const { isPremium } = quest;

  const handleCardClick = () => {
    // TODO: Use membership status and whether the challenge is premium to determine if the card should be clickable
    if (isPremium) return;
    handleFlip();
  };

  return (
    <motion.div
      className={`relative h-[474px] w-full max-w-sm rounded-xl perspective-midrange ${isPremium && 'opacity-80'}`}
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
      viewport={{ once: true, amount: 0.4 }}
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
          quest={quest}
          showDetails={isFlipped}
          isFlipping={isFlipping}
          onCardClick={handleCardClick}
        />

        <CardBack
          quest={quest}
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
