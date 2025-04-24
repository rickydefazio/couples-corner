import { Heart, Calendar, Award, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import React from 'react';
import SingleStat from './SingleStat';

const Stats = () => {
  // TODO: Pull values from the database
  const stats = [
    {
      value: 10762,
      label: 'Happy Couples',
      icon: <Heart className="h-8 w-8" />,
    },
    {
      value: 722,
      label: 'Challenges Completed',
      icon: <Award className="h-8 w-8" />,
    },
    {
      value: 3459,
      label: 'Milestones Celebrated',
      icon: <Calendar className="h-8 w-8" />,
    },
    {
      value: 4295,
      label: 'Relationship Years Tracked',
      icon: <Clock className="h-8 w-8" />,
    },
  ];

  return (
    <motion.section
      className="py-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.6 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {stats.map((stat, index) => (
            <SingleStat
              key={index}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Stats;
