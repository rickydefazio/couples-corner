'use client';

import { motion } from 'motion/react';

import ChallengeCard from '@/components/challenges/ChallengeCard';

import { challenges } from '@/data/challenges';

export default function ChallengeCollection() {
  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
      className="my-16 grid grid-cols-1 justify-items-center gap-6 px-2 py-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {challenges.map((challenge) => (
        <ChallengeCard key={challenge.id} challenge={challenge} />
      ))}
    </motion.section>
  );
}
