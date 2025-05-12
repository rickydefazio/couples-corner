import { motion, Variants } from 'motion/react';

import ExpectationsList from '@/components/challenges/ExpectationList';
import { type Challenge } from '@/data/challenges';
import { Quote } from 'lucide-react';
import Link from 'next/link';

interface CardBackProps {
  challenge: Challenge;
  showDetails: boolean;
  isFlipping: boolean;
  onCardClick: () => void;
}

export default function CardBack({
  challenge,
  showDetails,
  isFlipping,
  onCardClick,
}: CardBackProps) {
  const { title, authorNotes, expectations } = challenge;

  // Define variants for the animations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.3,
        when: 'beforeChildren',
        staggerChildren: 0.1,
      },
    },
  };

  const titleVariants: Variants = {
    hidden: { x: 20, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
    },
  };

  return (
    <motion.div
      className={`absolute h-full w-full overflow-hidden rounded-xl bg-white shadow-md backface-hidden hover:shadow-lg ${showDetails ? 'z-0' : 'z-1'}`}
      initial={{ rotateY: 180 }}
    >
      <motion.div
        className="flex h-full flex-col p-5"
        variants={containerVariants}
        initial="hidden"
        whileInView={showDetails ? 'visible' : 'hidden'}
        viewport={{ once: true, amount: 0.5 }}
      >
        <div className="flex flex-1 flex-col">
          <motion.h3
            className="font-primary text-primary mb-4 text-2xl"
            variants={titleVariants}
          >
            {title}
          </motion.h3>

          <motion.p
            className="mb-6 line-clamp-5 text-slate-600"
            variants={itemVariants}
          >
            <Quote className="mr-2 inline-block" />
            {`"${authorNotes}"`}
          </motion.p>

          <motion.div variants={itemVariants}>
            <ExpectationsList expectations={expectations} />
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-foreground my-auto text-sm"
          >
            You will not be able to change your selection after confirming.
            <span className="text-primary font-bold"> Have fun!</span>
          </motion.p>
        </div>

        <motion.div className="flex gap-3" variants={itemVariants}>
          <motion.button
            onClick={onCardClick}
            disabled={isFlipping}
            className="border-primary text-primary hover:bg-primary/5 flex-1 cursor-pointer rounded-full border font-bold disabled:cursor-not-allowed"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
          >
            Back
          </motion.button>

          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary hover:bg-primary-dark flex grow cursor-pointer flex-col items-center justify-center rounded-full font-bold text-white transition"
          >
            <Link href={`/challenges/${challenge.id}`} className="text-center">
              Confirm
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
