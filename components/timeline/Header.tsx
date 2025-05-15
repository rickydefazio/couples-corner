'use client';

import AnimatedText from '@/components/AnimatedText';
import { motion } from 'motion/react';

export const Header = () => (
  <>
    <h1 className="font-primary text-primary py-4 text-5xl leading-normal font-medium text-shadow-md md:text-6xl">
      <AnimatedText text="Your Love Story" />
    </h1>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="mb-8 px-2 py-4 text-center text-lg text-slate-500 md:text-xl"
    >
      Every special moment deserves to be remembered and celebrated.
    </motion.p>

    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="to-primary/10 mx-auto mb-14 max-w-3xl rounded-xl bg-gradient-to-br from-white p-6 text-center shadow-md"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="mb-4 text-slate-700"
      >
        Whenever a memorable moment occurs, capture it on your timeline! Over
        time, you&apos;ll have a beautiful collection of memories to look back
        on.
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
          You have something to celebrate in:{' '}
          <span className="text-primary cursor-default font-bold">10 days</span>
        </p>
      </motion.div>
    </motion.section>
  </>
);
