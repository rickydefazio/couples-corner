'use client';

import { motion } from 'motion/react';

export default function ChallengeInfoBox() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="to-primary/10 mx-auto max-w-3xl rounded-xl bg-gradient-to-br from-white p-6 text-center shadow-md"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="mb-4 text-slate-700"
      >
        Select any challenge below that you&apos;d like to experience with your
        significant other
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
        className="bg-primary/10 mx-auto flex max-w-md items-center justify-center rounded-xl p-4"
      >
        <p className="text-sm font-bold text-slate-700">
          A new challenge will be available in:{' '}
          <span className="text-primary font-bold">10 days</span>
        </p>
      </motion.div>
    </motion.section>
  );
}
