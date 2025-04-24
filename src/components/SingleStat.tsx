import { motion } from 'motion/react';
import React from 'react';

import CountUp from '@/components/CountUp';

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
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: 'easeOut' },
        },
        exit: {
          opacity: 0,
          y: 20,
          transition: { duration: 0.3, ease: 'easeOut' },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
      }}
      whileHover={{ y: -5 }}
    >
      <motion.div
        className="to-primary/10 mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-gray-700"
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        {icon}
      </motion.div>
      <motion.h3
        className="text-primary font-primary text-4xl font-bold"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          delay: index * 0.1 + 0.1,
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
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 + 0.2 }}
      >
        {label}
      </motion.p>
    </motion.div>
  );
};

export default SingleStat;
