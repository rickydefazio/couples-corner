import { motion } from 'framer-motion';
import React from 'react';

import CountUp from '@/components/CountUp';
import {
  variants,
  DURATION,
  DELAY,
  interactions,
  VIEWPORT,
} from '@/utils/animation';

interface StatProps {
  value: number;
  label: string;
  icon: React.ReactNode;
  index: number;
}

const SingleStat = ({ value, label, icon, index }: StatProps) => {
  return (
    <motion.div
      className="flex flex-1 flex-col items-center rounded-lg bg-white p-6 text-center shadow-lg hover:shadow-xl"
      variants={variants.item}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT.ONCE_HALF}
      transition={{
        duration: DURATION.DEFAULT,
        delay: index * DELAY.SMALL,
      }}
      whileHover={interactions.cardHover}
    >
      <motion.div
        className="to-primary/10 mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-gray-700"
        whileHover={interactions.iconHover}
      >
        {icon}
      </motion.div>
      <motion.h3
        className="text-primary font-primary text-4xl font-bold"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={VIEWPORT.ONCE}
        transition={{
          delay: index * DELAY.SMALL + DELAY.SMALL,
          type: 'spring',
          stiffness: 100,
        }}
      >
        <CountUp value={value} />
      </motion.h3>
      <motion.p
        className="font-secondary mt-2 text-gray-500"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT.ONCE}
        transition={{ delay: index * DELAY.SMALL + DELAY.MEDIUM }}
      >
        {label}
      </motion.p>
    </motion.div>
  );
};

export default SingleStat;
