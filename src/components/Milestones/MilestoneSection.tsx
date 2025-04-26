'use client';

import { differenceInDays, isBefore } from 'date-fns';
import { AnimatePresence, motion } from 'motion/react';

import Journal from '@/components/journal/Journal';
import MilestoneBadge from '@/components/milestones/MilestoneBadge';
import { useRelationship } from '@/contexts/RelationshipContext';
import { useJournal } from '@/hooks/useJournal';

export default function MilestoneSection() {
  const { completedYears, startDate } = useRelationship();

  const milestones = new Array(completedYears + 1)
    .fill(0)
    .map((_, index) => index + 1);

  const { isOpen, selectedYear, openJournal, closeJournal } = useJournal();

  const handleMilestoneClick = (year: number) => {
    openJournal(year);
  };

  const getDaysUntilNextMilestone = () => {
    const today = new Date();
    const relationshipStartDate = new Date(startDate);

    const anniversaryMonth = relationshipStartDate.getMonth();
    const anniversaryDay = relationshipStartDate.getDate();

    let nextAnniversary = new Date(
      today.getFullYear(),
      anniversaryMonth,
      anniversaryDay
    );

    // If this year's anniversary has already passed, set to next year
    if (isBefore(nextAnniversary, today)) {
      nextAnniversary = new Date(
        today.getFullYear() + 1,
        anniversaryMonth,
        anniversaryDay
      );
    }

    return differenceInDays(nextAnniversary, today);
  };

  const daysUntilNextMilestone = getDaysUntilNextMilestone();

  return (
    <section className="mt-8 pt-6 sm:mt-10 sm:pt-8 md:mt-12">
      <AnimatePresence>
        <motion.h2
          key="milestone-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="font-primary text-primary py-2 text-center text-4xl leading-normal sm:text-5xl"
        >
          Your Love Journey
        </motion.h2>

        <motion.p
          key="milestone-quote"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="px-2 py-4 text-center text-gray-500 italic sm:text-lg"
        >
          Every year together tells a unique story worth treasuring.{' '}
        </motion.p>

        <motion.section
          key="milestone-info-box"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="to-primary/10 mx-auto mb-4 max-w-3xl rounded-xl bg-gradient-to-br from-white p-6 text-center shadow-md sm:mb-6 md:mb-8 lg:mb-10"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.4 }}
            className="mb-4 text-gray-700"
          >
            Select any <span className="font-bold">unlocked</span> milestone to
            view special moments or add new highlights from that year of your
            journey together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.5,
              delay: 0.8,
              type: 'spring',
              stiffness: 200,
            }}
            className="bg-primary/10 mx-auto flex max-w-md items-center justify-center rounded-full p-4"
          >
            <p className="text-sm font-bold text-gray-700">
              Your next milestone unlocks in:{' '}
              <motion.span
                className="text-primary font-bold"
                whileHover={{ scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {daysUntilNextMilestone} days
              </motion.span>
            </p>
          </motion.div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.4,
            staggerChildren: 0.05,
          }}
          className="flex flex-wrap justify-center gap-4 py-4"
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
