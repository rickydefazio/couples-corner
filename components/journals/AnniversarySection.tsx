'use client';

import { differenceInDays, isBefore } from 'date-fns';
import { motion } from 'motion/react';

import AnimatedText from '@/components/AnimatedText';
import AnniversaryBadge from '@/components/journals/AnniversaryBadge';
import Journal from '@/components/journals/Journal';
import { useRelationship } from '@/contexts/RelationshipContext';
import { useJournal } from '@/hooks/useJournal';

export default function AnniversarySection() {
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
    <section>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mb-6 overflow-hidden py-4 text-center"
      >
        <h1 className="font-primary text-primary mb-10 text-4xl leading-tight text-shadow-md sm:text-5xl md:text-6xl">
          <AnimatedText text="Anniversary Journals" />
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mx-auto max-w-2xl text-lg text-slate-500 md:text-xl"
        >
          Every year together tells a unique story worth treasuring.{' '}
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="to-primary/10 mx-auto mb-4 max-w-2xl rounded-xl bg-gradient-to-br from-white p-6 text-center shadow-md sm:mb-6 md:mb-8 lg:mb-10"
      >
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="mb-4 text-slate-700"
        >
          Select any <span className="font-bold">anniversary</span> to view or
          add highlights using our journal.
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
          className="bg-primary/10 mx-auto flex max-w-md items-center justify-center rounded-xl p-4"
        >
          <p className="text-sm font-bold text-slate-700">
            Your anniversary is in:{' '}
            <motion.span
              className="text-primary cursor-default font-bold"
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {daysUntilNextMilestone} days
            </motion.span>
          </p>
        </motion.div>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-4 py-4">
        {milestones.map((year, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex justify-center"
          >
            <AnniversaryBadge
              year={year}
              unlocked={year <= completedYears}
              hasEntry={index === 0 ? true : false}
              onClick={handleMilestoneClick}
            />
          </motion.div>
        ))}
      </div>

      <Journal
        isOpen={isOpen}
        selectedYear={selectedYear}
        onClose={closeJournal}
      />
    </section>
  );
}
