'use client';

import { motion } from 'motion/react';

import Heart from '@/components/Heart';

export default function HeartbeatAnimation() {
  return (
    <motion.span
      className="z-10 inline-block cursor-grab text-xl active:cursor-grabbing sm:text-2xl"
      animate={{
        scale: [1, 1.2, 1, 1.2, 1],
      }}
      transition={{
        duration: 0.8,
        ease: 'easeInOut',
        repeat: Infinity,
        repeatDelay: 0.5,
      }}
      drag
      dragConstraints={{
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
      }}
      dragElastic={1}
    >
      <Heart />
    </motion.span>
  );
}
