'use client';

import { motion } from 'motion/react';

import Heart from '@/components/Heart';

export default function Divider() {
  return (
    <motion.div
      className="relative my-12 py-6"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <div className="w-11/12 border-t border-red-200" />
      </div>
      <div className="relative flex justify-center">
        <span className="rounded-full border-1 border-red-200 bg-red-100 p-2">
          <Heart />
        </span>
      </div>
    </motion.div>
  );
}
