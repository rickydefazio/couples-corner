'use client';

import { Zap } from 'lucide-react';
import { motion } from 'motion/react';

export default function UrgencyBadge({
  daysRemaining,
}: {
  daysRemaining: number;
}) {
  const renderTimeRemaining = () => {
    if (daysRemaining > 1) return `${daysRemaining} Days Left`;

    return `< 24 Hours Left`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="flex w-fit items-center justify-center rounded-full font-semibold text-cyan-700"
    >
      <span className="flex items-center justify-center">
        <Zap
          aria-label="Zap"
          role="img"
          className="mr-2 h-4 w-4"
          fill="currentColor"
        />
      </span>
      <span className="text-sm sm:text-base">{renderTimeRemaining()}</span>
    </motion.div>
  );
}
