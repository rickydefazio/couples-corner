import { Check, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';

import TagList from '@/components/challenges/TagList';
import { type Challenge } from '@/data/challenges';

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
  const { title, description, tags, image, completed, spicy, isPremium } =
    challenge;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    hover: {
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  return (
    <motion.div
      className={`absolute h-full w-full overflow-hidden rounded-xl bg-white shadow-md backface-hidden hover:shadow-lg ${showDetails ? 'z-0' : 'z-1'}`}
      initial={{ rotateY: 0 }}
    >
      <motion.div
        className="flex h-full flex-col"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="relative h-52 overflow-hidden"
          variants={itemVariants}
        >
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
            priority
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />

          {isPremium && spicy && (
            <motion.div
              className="border-primary absolute top-3 right-3 rounded-full border-1 bg-black p-1 text-xs"
              variants={itemVariants}
            >
              <Flame
                size={20}
                fill="currentColor"
                className="text-primary animate-pulse"
              />
            </motion.div>
          )}

          {completed && (
            <motion.div
              className="bg-primary absolute top-3 left-3 rounded-full p-1.5 text-white shadow-md"
              variants={itemVariants}
            >
              <Check size={16} />
            </motion.div>
          )}
        </motion.div>

        <motion.div
          className="flex flex-1 flex-col justify-between p-4"
          variants={itemVariants}
        >
          <div>
            <motion.h3
              className="font-primary text-primary mb-2 text-xl"
              variants={itemVariants}
            >
              {title}
            </motion.h3>
            <motion.p
              className="line-clamp-4 overflow-hidden text-sm text-slate-600"
              variants={itemVariants}
            >
              {description}
            </motion.p>
          </div>

          <motion.div variants={itemVariants}>
            <TagList tags={tags} />
          </motion.div>
        </motion.div>

        <motion.div className="px-4 pb-4" variants={itemVariants}>
          <motion.button
            onClick={onCardClick}
            disabled={isFlipping}
            className="border-primary text-primary hover:bg-primary/5 w-full cursor-pointer rounded-lg border px-4 py-2 text-sm font-bold disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            View Details
          </motion.button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
