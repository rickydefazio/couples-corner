'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

import { DURATION, DELAY, STAGGER } from '@/utils/animation';

export default function CTA({
  title,
  description,
  buttonText,
}: {
  title: string;
  description: string;
  buttonText: string;
}) {
  const sentences = description.split(/(?<=[.?!])\s+/);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: DURATION.DEFAULT }}
      className="border-primary to-primary/10 my-6 rounded-xl bg-gradient-to-br from-white p-8 text-center shadow-md"
    >
      <motion.h3
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION.MEDIUM, delay: DELAY.SMALL }}
        className="font-primary text-primary mb-4 text-3xl"
      >
        {title}
      </motion.h3>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION.MEDIUM, delay: DELAY.MEDIUM }}
        className="mb-6 text-gray-500"
      >
        {sentences.map((sentence, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: DURATION.MEDIUM,
              delay: DELAY.LARGE + index * STAGGER.MEDIUM,
              // Optimize by reducing GPU load
              willChange: index === 0 ? 'auto' : 'opacity',
            }}
            className="block"
          >
            {sentence}
          </motion.span>
        ))}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.MEDIUM, delay: DELAY.LARGE }}
      >
        <Link
          href="/pricing"
          className="bg-primary hover:bg-primary-dark inline-block cursor-pointer rounded-full px-5 py-2.5 font-bold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg active:scale-95"
        >
          <motion.span
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: DURATION.FAST }}
            className="inline-block"
          >
            {buttonText}
          </motion.span>
        </Link>
      </motion.div>
    </motion.section>
  );
}
