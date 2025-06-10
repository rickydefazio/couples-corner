'use client';

import QuickNavGrid from '@/components/dashboard/QuickNavGrid';
import TimeTrackerCard from '@/components/dashboard/TimeTrackerCard';
import PageContainer from '@/components/layout/PageContainer';
import { StatsGrid } from '@/components/StatsGrid';
import { useCoupleContext } from '@/contexts/CoupleContext';

export default function Dashboard() {
  const couple = useCoupleContext();

  return (
    <PageContainer className="py-10 sm:py-16 md:py-20 lg:py-24">
      <TimeTrackerCard couple={couple} />
      {/* TODO: Get stats from context */}
      <StatsGrid />
      <QuickNavGrid couple={couple} />
    </PageContainer>
  );
}
