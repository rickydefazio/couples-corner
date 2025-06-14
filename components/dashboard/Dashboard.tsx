'use client';

import QuickNavGrid from '@/components/dashboard/QuickNavGrid';
import TimeTrackerCard from '@/components/dashboard/TimeTrackerCard';
import PageContainer from '@/components/layout/PageContainer';
import { StatsGrid } from '@/components/StatsGrid';
import { useCoupleContext } from '@/contexts/CoupleContext';
import { QuoteIcon } from 'lucide-react';

export default function Dashboard() {
  const couple = useCoupleContext();

  return (
    <PageContainer className="py-10 sm:py-16 md:py-20 lg:py-24">
      <TimeTrackerCard couple={couple} />

      <div className="relative mb-14 flex w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-purple-900 to-rose-900 p-8 shadow-xl sm:mb-16 md:mb-18 md:p-12 lg:mb-20 xl:mb-22">
        <QuoteIcon className="absolute top-4 left-4 h-8 w-8 text-rose-300/60" />
        <p className="font-glory text-center text-rose-100 italic sm:text-lg md:max-w-3xl md:text-xl lg:max-w-4xl lg:text-2xl xl:text-3xl">
          A lifetime in love is a collection of ordinary days made extraordinary
          by the person we choose to share them with.
        </p>
        <QuoteIcon className="absolute right-4 bottom-4 h-8 w-8 text-rose-300/60" />
      </div>
      <StatsGrid couple={couple} />
      <QuickNavGrid couple={couple} />
    </PageContainer>
  );
}
