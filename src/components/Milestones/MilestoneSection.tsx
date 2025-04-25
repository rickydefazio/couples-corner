'use client';

import { AnimatePresence, motion } from 'motion/react';

import Journal from '@/components/journal/Journal';
import MilestoneBadge from '@/components/milestones/MilestoneBadge';
import { useJournal } from '@/hooks/useJournal';
import { useMilestones } from '@/hooks/useMilestones';

interface MilestoneSectionProps {
  startDate: string;
}

const milestones = new Array(50).fill(0).map((_, index) => index + 1);

export default function MilestoneSection({ startDate }: MilestoneSectionProps) {
  const { completedYears } = useMilestones(startDate);
  const { isOpen, selectedYear, openJournal, closeJournal } = useJournal();

  const handleMilestoneClick = (year: number) => {
    openJournal(year);
  };

  return (
    <section className="mt-8 pt-6 sm:mt-10 sm:pt-8 md:mt-12">
      <AnimatePresence>
        <motion.h2
          key="milestone-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-primary text-primary mb-4 text-center text-4xl leading-normal sm:text-5xl md:mb-6"
        >
          Your Love Journey
        </motion.h2>

        <motion.p
          key="milestone-quote"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-8 px-2 text-center text-gray-500 italic sm:mb-10 sm:text-lg lg:mb-12"
        >
          &quot;Beautiful memories you&apos;ve shared together&quot;
        </motion.p>

        <motion.div
          key="milestone-description"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.4,
            delay: 0.3,
            type: 'spring',
            stiffness: 80,
            damping: 10,
          }}
          className="mb-16 p-4"
        >
          <div className="to-primary/10 mx-auto max-w-3xl rounded-xl bg-gradient-to-br from-white p-6 text-center shadow-lg">
            <p className="mb-4 text-gray-700">
              <span className="font-bold">A lifetime in love</span> is a
              collection of ordinary days made extraordinary by the person we
              choose to share them with.
            </p>
            <p className="text-primary-dark mb-4 font-bold">
              Forever begins with a single moment —{' '}
              <span className="italic">capture it.</span>
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.4,
            staggerChildren: 0.05,
          }}
          className="flex flex-wrap justify-center gap-4"
        >
          {milestones.map((year, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.02 }}
              className="flex justify-center"
            >
              <MilestoneBadge
                year={year}
                unlocked={year <= completedYears}
                hasEntry={index === 0 ? true : false}
                onClick={handleMilestoneClick}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      <Journal
        isOpen={isOpen}
        selectedYear={selectedYear}
        onClose={closeJournal}
      />
    </section>
  );
}
