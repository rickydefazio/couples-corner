import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Challenge } from '@/components/Challenges/ChallengeCollection';
import TagList from '@/components/Challenges/TagList';

interface CardFrontProps {
  challenge: Challenge;
  showDetails: boolean;
  isFlipping: boolean;
  onCardClick: () => void;
}

export default function CardFront({
  challenge,
  showDetails,
  isFlipping,
  onCardClick,
}: CardFrontProps) {
  const { title, description, tags, spice, image, completed, isPremium } =
    challenge;

  return (
    <motion.div
      className={`absolute h-full w-full overflow-hidden rounded-xl bg-white shadow-md backface-hidden hover:shadow-lg ${showDetails ? 'z-0' : 'z-1'}`}
      initial={{ rotateY: 0 }}
    >
      <div className="flex h-full flex-col">
        <div className="relative h-52 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {isPremium && (
            <motion.div
              className="absolute top-3 right-3 px-3 py-1 text-xs"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {spice}
            </motion.div>
          )}

          {completed && (
            <motion.div
              className="bg-primary absolute top-3 left-3 rounded-full p-1.5 text-white shadow-md"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
              }}
            >
              <Check size={16} />
            </motion.div>
          )}
        </div>

        <motion.div
          className="flex flex-1 flex-col justify-between p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div>
            <h3 className="font-primary text-primary mb-2 text-xl">{title}</h3>
            <p className="line-clamp-4 overflow-hidden text-sm text-gray-600">
              {description}
            </p>
          </div>

          <TagList tags={tags} />
        </motion.div>

        <div className="px-4 pb-4">
          <motion.button
            onClick={onCardClick}
            disabled={isFlipping}
            className="border-primary text-primary hover:bg-primary/5 w-full cursor-pointer rounded-lg border px-4 py-2 text-sm font-bold disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            View Details
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
