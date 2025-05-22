import { Metadata } from 'next/types';

import QuickNavGrid from '@/components/dashboard/QuickNavGrid';
import TimeTrackerCard from '@/components/dashboard/TimeTrackerCard';
import PageContainer from '@/components/layout/PageContainer';
export const metadata: Metadata = {
  title: 'Dashboard | Couples Corner',
  description: 'Your relationship dashboard.',
};

export default function DashboardPage() {
  return (
    <PageContainer className="py-10 sm:py-16 md:py-20 lg:py-24">
      <TimeTrackerCard />

      <QuickNavGrid />
    </PageContainer>
  );
}
