'use client';

import { motion } from 'framer-motion';

import AnimatedText from '@/components/AnimatedText';

export default function ChallengeHeading() {
  const daysUntilNextChallenge = 10; // TODO: Get this from the database

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="mb-6 overflow-hidden p-4 text-center"
    >
      <h1 className="font-primary text-primary mb-4 text-4xl leading-tight sm:text-5xl md:text-6xl">
        <AnimatedText text="Couple's Challenges" />
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mx-auto my-10 max-w-2xl text-lg text-gray-500 italic md:text-xl"
      >
        Spice up your relationship with a monthly challenge!
      </motion.p>

      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="to-primary/10 mx-auto max-w-3xl rounded-xl bg-gradient-to-br from-white p-6 text-center shadow-md"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="mb-4 text-gray-700"
        >
          Each month, select <strong>one</strong> challenge that you&apos;d like
          to experience with your significant other. These experiences are
          designed to bring you closer together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.5,
            delay: 0.8,
            type: 'spring',
            stiffness: 200,
          }}
          className="bg-primary/10 mx-auto flex max-w-md items-center justify-center rounded-full p-4"
        >
          <p className="text-sm font-bold text-gray-700">
            Your next challenge selection is available in:{' '}
            <motion.span
              className="text-primary font-bold"
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {daysUntilNextChallenge} days
            </motion.span>
          </p>
        </motion.div>
      </motion.section>
    </motion.section>
  );
}
