'use client';

import { Calendar, Gift, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function ValueProposition() {
  return (
    <motion.section
      id="value-proposition"
      className="relative overflow-hidden px-4 py-20"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true, amount: 0.4 }}
    >
      <h2 className="font-primary text-primary relative mb-8 text-center text-3xl text-shadow-md md:text-4xl">
        The Perfect Match For Every Love Story
      </h2>

      <p className="relative mx-auto mb-12 max-w-2xl text-center text-slate-600">
        Whether you're just beginning your journey together or celebrating years
        of love, Couples Corner is designed to strengthen and celebrate your
        unique relationship.
      </p>
      <div className="relative mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        {/* background glow */}
        <div className="absolute top-1/2 left-1/2 h-[300px] w-[90%] max-w-3xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-red-100/90 via-red-100/60 to-red-100/30 opacity-60 blur-[80px]"></div>

        {/* Card 1 - New Couples */}
        <motion.div
          className="group flex flex-col items-center rounded-xl border border-pink-100 bg-white/90 p-8 shadow-lg backdrop-blur-sm hover:shadow-xl"
          whileHover={{ y: -5 }}
        >
          <motion.div
            className="to-primary/10 mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-white text-slate-700 shadow-md"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <Calendar size={32} className="text-primary" />
          </motion.div>
          <h3 className="mb-4 text-center text-xl font-bold md:text-2xl">
            New Couples and Newlyweds
          </h3>
          <p className="text-center text-slate-600">
            Start your journey right by documenting your firsts, learning more
            about each other, and establishing traditions that will last a
            lifetime. Create the foundation for a strong partnership from day
            one.
          </p>
        </motion.div>

        {/* Card 2 - Established Relationships */}
        <motion.div
          className="group flex flex-col items-center rounded-xl border border-pink-100 bg-white/90 p-8 shadow-lg backdrop-blur-sm hover:shadow-xl"
          whileHover={{ y: -5 }}
        >
          <motion.div
            className="to-primary/10 mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-white shadow-md"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <Heart size={32} className="text-primary" />
          </motion.div>
          <h3 className="mb-4 text-center text-xl font-bold md:text-2xl">
            Established Relationships
          </h3>
          <p className="text-center text-slate-600">
            Reignite your connection and rediscover the joy in your
            relationship. Break out of routines with new challenges, celebrate
            your journey together, and create fresh memories that deepen your
            bond.
          </p>
        </motion.div>

        {/* Card 3 - Perfect Gift */}
        <motion.div
          className="group flex flex-col items-center rounded-xl border border-pink-100 bg-white/90 p-8 shadow-lg backdrop-blur-sm hover:shadow-xl"
          whileHover={{ y: -5 }}
        >
          <motion.div
            className="to-primary/10 mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-white text-slate-700 shadow-md"
            whileHover={{ scale: 1.1, rotate: 5 }}
          >
            <Gift size={32} className="text-primary" />
          </motion.div>
          <h3 className="mb-4 text-center text-xl font-bold md:text-2xl">
            The Perfect Gift
          </h3>
          <p className="text-center text-slate-600">
            Give the gift of quality time and shared experiences. Whether for an
            anniversary, wedding, or just because, Couples Corner is an
            investment in a relationship that the special couple in your life
            will treasure.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
