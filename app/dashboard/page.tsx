import { Metadata } from 'next/types';

import TimeTrackerCard from '@/components/dashboard/TimeTrackerCard';
import PageContainer from '@/components/layout/PageContainer';

export const metadata: Metadata = {
  title: 'Dashboard | Couples Corner',
};

export default function DashboardPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <TimeTrackerCard />
    </PageContainer>
  );
}
