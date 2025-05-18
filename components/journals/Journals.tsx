'use client';

import { motion } from 'motion/react';

import Journal from '@/components/journals/Journal';
import JournalModal from '@/components/journals/JournalModal';
import JournalsHeader from '@/components/journals/JournalsHeader';
import { useRelationshipContext } from '@/contexts/RelationshipContext';
import { useState } from 'react';

export default function Journals() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState<number>(0);

  const openJournal = (year: number) => {
    setSelectedYear(year);
    setIsOpen(true);
  };

  const closeJournal = () => {
    setIsOpen(false);
  };

  const { completedYears, daysUntilNextAnniversary } = useRelationshipContext();

  const anniversaries = new Array(completedYears + 1)
    .fill(0)
    .map((_, index) => index + 1);

  const handleMilestoneClick = (year: number) => {
    openJournal(year);
  };

  return (
    <>
      <JournalsHeader daysUntilNextAnniversary={daysUntilNextAnniversary} />

      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-4 py-10">
        {anniversaries.map((year, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex justify-center"
          >
            <Journal
              year={year}
              unlocked={year <= completedYears}
              hasEntry={index === 0 ? true : false}
              onClick={handleMilestoneClick}
            />
          </motion.div>
        ))}
      </div>

      <JournalModal
        isOpen={isOpen}
        selectedYear={selectedYear}
        onClose={closeJournal}
      />
    </>
  );
}
