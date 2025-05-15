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
  </>
);
