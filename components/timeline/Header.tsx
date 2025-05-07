'use client';

import { motion } from 'motion/react';

export const Header = () => (
  <>
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="font-primary text-primary py-2 text-center text-4xl leading-normal sm:text-5xl"
    >
      Your Love Story
    </motion.h1>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="mb-8 px-2 py-4 text-center text-slate-500 sm:text-lg"
    >
      Every special moment deserves to be remembered and celebrated.
    </motion.p>
  </>
);
