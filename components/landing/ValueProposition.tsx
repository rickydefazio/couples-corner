'use client';

import { Calendar, Gift, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function ValueProposition() {
  return (
    <motion.section
      id="value-proposition"
      className="relative overflow-hidden px-2 py-20"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true }}
    >
      <h2 className="font-primary text-primary relative mb-8 text-center text-3xl text-shadow-md sm:text-4xl md:text-5xl">
        For Every Kind of Love
      </h2>

      <p className="relative mx-auto mb-12 max-w-2xl text-center text-slate-600">
        Whether you&apos;re writing your first chapters or adding new pages to a
        long story, Couples Corner brings you closer—one shared Moment at a
        time.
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
            New Couples
          </h3>
          <p className="text-center text-slate-600">
            Build a foundation of meaningful Moments that help you learn, grow,
            and create lasting memories together.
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
            Break out of routine with thoughtfully designed Moments that spark
            laughter, conversation, and rediscovery.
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
            Surprise your partner with the gift of presence. Whether it&apos;s
            an anniversary or just-because, a Moment shared is a memory
            treasured.
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}
