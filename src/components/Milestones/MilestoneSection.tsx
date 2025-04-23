'use client';

import React from 'react';
import MilestoneBadge from '@/components/Milestones/MilestoneBadge';
import { useMilestones } from '@/hooks/useMilestones';
import { useJournal } from '@/hooks/useJournal';
import Journal from '@/components/Journal';

interface MilestoneSectionProps {
  startDate: string;
}

const milestones = new Array(50).fill(0).map((_, index) => index + 1);

export default function MilestoneSection({ startDate }: MilestoneSectionProps) {
  const hasEntry = Math.random() > 0.5; // TODO: Pull from DB
  const { completedYears } = useMilestones(startDate);
  const { isOpen, selectedYear, openJournal, closeJournal } = useJournal();

  const handleMilestoneClick = (year: number) => {
    openJournal(year);
  };

  return (
    <section className="mt-8 pt-6 sm:mt-10 sm:pt-8 md:mt-12">
      <h2 className="font-primary text-primary mb-4 text-center text-4xl leading-normal sm:text-5xl md:mb-6">
        Your Love Journey
      </h2>

      <section>
        <p className="mb-8 px-2 text-center text-gray-500 italic sm:mb-10 sm:text-lg lg:mb-12">
          &quot;Beautiful memories you&apos;ve shared together&quot;
        </p>

        <div className="mb-16 p-4">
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
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {milestones.map((year, index) => (
            <div key={index} className="flex justify-center">
              <MilestoneBadge
                year={year}
                unlocked={year <= completedYears}
                hasEntry={hasEntry}
                onClick={handleMilestoneClick}
              />
            </div>
          ))}
        </div>
      </section>

      <Journal
        isOpen={isOpen}
        selectedYear={selectedYear}
        onClose={closeJournal}
      />
    </section>
  );
}
