'use client';

import { motion } from 'framer-motion';
import React from 'react';

import AnimatedText from '@/components/AnimatedText';

export default function TimeHeading() {
  return (
    <section className="text-center">
      <h1 className="font-primary text-primary mb-2 text-5xl leading-normal font-medium sm:text-6xl lg:text-7xl">
        <AnimatedText text="Time in Love" />
      </h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="px-2 py-4 text-lg text-gray-500 italic sm:text-xl"
      >
        &quot;Every moment together is worth celebrating&quot;
      </motion.p>
    </section>
  );
}
