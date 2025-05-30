'use client';

import { getDaysUntilNextMonth } from '@/lib/utils';
import { Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function UrgencyBadge() {
  const daysUntilNextMonth = getDaysUntilNextMonth();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="flex w-fit items-center justify-center rounded-full font-semibold text-cyan-700"
    >
      <span className="flex items-center justify-center">
        <Zap className="mr-2 h-4 w-4" fill="currentColor" />
      </span>
      <span className="text-sm sm:text-base">
        {daysUntilNextMonth > 1
          ? `${daysUntilNextMonth} Days Left`
          : '1 Day Left'}
      </span>
    </motion.div>
  );
}
