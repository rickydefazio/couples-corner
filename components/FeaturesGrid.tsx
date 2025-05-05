'use client';

import {
  CalendarDays,
  Clock,
  Lightbulb,
  NotebookPen,
  Swords,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';

export default function FeaturesGrid() {
  const features = [
    {
      icon: <CalendarDays className="text-primary h-6 w-6" />,
      title: 'Interactive Timeline',
      description:
        'Document your relationship journey with photos, notes, and special moments in a beautiful interactive timeline.',
    },
    {
      icon: <Swords className="text-primary h-6 w-6" />,
      title: 'Couple Challenges',
      description:
        'Strengthen your bond with fun, thoughtful challenges designed to bring you closer together.',
    },
    {
      icon: <NotebookPen className="text-primary h-6 w-6" />,
      title: 'Milestone Journal',
      description:
        'Capture and cherish your relationship highlights in a dedicated journal.',
    },
    {
      icon: <Clock className="text-primary h-6 w-6" />,
      title: 'Memory Preservation',
      description:
        'Create a digital memory bank of your relationship that you can look back on for years to come.',
    },
    {
      icon: <Lightbulb className="text-primary h-6 w-6" />,
      title: 'Relationship Insights',
      description:
        'Gain meaningful insights into your relationship patterns and growth over time.',
    },
    {
      icon: <Users className="text-primary h-6 w-6" />,
      title: 'Shareable Snapshots',
      description:
        'Share your relationship highlights privately with family and friends, or publicly with the world.',
    },
  ];

  return (
    <motion.section
      className="relative overflow-hidden px-4 py-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true, amount: 0.4 }}
    >
      <h2 className="font-primary text-primary mb-8 text-center text-3xl text-shadow-md md:text-4xl">
        Spark Moments, Capture Forever
      </h2>

      <p className="mx-auto mb-12 max-w-3xl text-center text-gray-600">
        From first kisses to inside jokes, our thoughtful features help you
        preserve what makes your relationship uniquely yours.
      </p>

      <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {/* background glow */}
        <div className="absolute top-1/2 left-1/2 h-[300px] w-[90%] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-red-100/90 via-red-100/60 to-red-100/30 opacity-60 blur-[80px]"></div>

        {features.map((feature, index) => (
          <motion.div
            key={index}
            className="group flex flex-col items-center rounded-xl border border-pink-100 bg-white/90 p-8 shadow-lg backdrop-blur-sm hover:shadow-xl"
            whileHover={{ y: -5 }}
          >
            <motion.div
              className="to-primary/10 mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-white shadow-md"
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              {feature.icon}
            </motion.div>
            <h3 className="mb-3 text-center text-xl font-bold">
              {feature.title}
            </h3>
            <p className="text-center text-gray-600">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
