import { Award, Calendar, Clock, Heart } from 'lucide-react';
import { motion } from 'motion/react';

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
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            duration: 0.4,
          },
        },
        exit: {
          opacity: 0,
          transition: { duration: 0.3, ease: 'easeOut' },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4 }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mt-10 flex flex-wrap justify-center gap-4"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                duration: 0.4,
                ease: 'easeOut',
                staggerChildren: 0.05,
              },
            },
            exit: {
              opacity: 0,
              transition: {
                duration: 0.3,
                ease: 'easeOut',
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.4, delay: 0.1 }}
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
