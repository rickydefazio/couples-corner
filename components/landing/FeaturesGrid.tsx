'use client';

import { motion } from 'motion/react';

import { DynamicIcon } from '@/components/DynamicIcon';

const features = [
  {
    iconName: 'MapPlus',
    title: 'Monthly Date Ideas',
    description:
      'Fresh, curated experiences delivered every month. No more "what should we do tonight?"',
  },
  {
    iconName: 'CalendarDays',
    title: 'Relationship Tracking',
    description:
      "See how long you've been together, upcoming anniversaries, and moments you've shared.",
  },
  {
    iconName: 'BookPlus',
    title: 'Core Collection Access for Paid Users',
    description:
      'Save details about your experiences, and create a catalog of memories.',
  },
];

export default function FeaturesGrid() {
  return (
    <motion.section
      className="relative overflow-hidden px-2 py-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true }}
    >
      <h2 className="font-primary text-primary mb-16 text-center text-3xl text-shadow-md sm:text-4xl md:text-5xl">
        Capture The Moment, Hold It Forever
      </h2>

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
              <DynamicIcon
                name={feature.iconName}
                className="text-primary h-6 w-6"
              />
            </motion.div>
            <h3 className="mb-3 text-center text-xl font-bold">
              {feature.title}
            </h3>
            <p className="text-center text-slate-600">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
