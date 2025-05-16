'use client';

import { motion } from 'motion/react';

import AnimatedText from '@/components/AnimatedText';
import ChallengeInfoBox from '@/components/challenges/ChallengeInfoBox';

export default function ChallengesHeading() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="mb-6 overflow-hidden py-4 text-center"
    >
      <h1 className="font-primary text-primary mb-4 text-4xl leading-tight text-shadow-md sm:text-5xl md:text-6xl">
        <AnimatedText text="Relationship Challenges" />
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mx-auto my-10 max-w-2xl text-lg text-slate-500 md:text-xl"
      >
        Spice up your relationship with challenges designed to help you grow
        together!
      </motion.p>

      <ChallengeInfoBox />
    </motion.section>
  );
}
