import { motion } from 'motion/react';

import CountUp from '@/components/CountUp';
import DynamicIcon from '@/components/DynamicIcon';

interface StatProps {
  value: number;
  label: string;
  iconName: string;
  index: number;
}

const SingleStat = ({ value, label, iconName, index }: StatProps) => {
  return (
    <motion.div
      className="flex min-w-[140px] flex-1 flex-col items-center rounded-lg bg-white p-6 text-center shadow-lg hover:shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        duration: 0.4,
        delay: index * 0.1,
      }}
      whileHover={{ y: -5 }}
    >
      <motion.div
        className="to-primary/10 mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-white text-slate-700"
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        <DynamicIcon name={iconName} className="h-8 w-8" />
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
        className="mt-2 text-slate-500"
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
