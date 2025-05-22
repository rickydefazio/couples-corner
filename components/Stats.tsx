'use client';

import { motion } from 'motion/react';

import SingleStat from '@/components/SingleStat';

const stats = [
  {
    value: 10762,
    label: 'Adventurous Couples',
    iconName: 'Heart',
  },
  {
    value: 722,
    label: 'Moments Completed',
    iconName: 'Check',
  },
  {
    value: 4295,
    label: 'Bonus Moments Completed',
    iconName: 'ListCheck',
  },
];

const Stats = () => {
  return (
    <motion.section
      className="py-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          {stats.map((stat, index) => (
            <SingleStat
              key={index}
              value={stat.value}
              label={stat.label}
              iconName={stat.iconName}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Stats;
