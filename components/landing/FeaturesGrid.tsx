'use client';

import { motion } from 'motion/react';

import { DynamicIcon } from '@/components/DynamicIcon';

const features = [
  {
    iconName: 'MapPlus',
    title: 'Monthly Date Ideas',
    description:
      'No more "what should we do tonight?" Get a curated date idea every month that sparks excitement and eliminates decision fatigue.',
  },
  {
    iconName: 'CalendarDays',
    title: 'Progress Tracking',
    description:
      "See how long you've been together, upcoming anniversaries, and moments you've shared.",
  },
  {
    iconName: 'BookPlus',
    title: 'Core Collection Access',
    description:
      'Instant access to our collection of experiences, from cozy nights in to adventurous outings.',
  },
  {
    iconName: 'BookPlus',
    title: 'Coming Soon',
    description:
      'Instant access to our collection of experiences, from cozy nights in to adventurous outings.',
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
      <h2 className="mb-16 text-center text-3xl font-semibold text-slate-700 text-shadow-md sm:text-4xl md:text-5xl">
        From <span className="text-slate-500/40 line-through">Routine</span> to{' '}
        <span className="text-primary font-primary underline">Romance</span>
      </h2>

      <p className="mb-16 text-center text-slate-600">Placeholder text here</p>

      <div className="relative grid gap-8 md:grid-cols-2 xl:grid-cols-4">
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
