import { Metadata } from 'next/types';

import { getCouple } from '@/app/actions/getCouple';
import QuickNavGrid from '@/components/dashboard/QuickNavGrid';
import TimeTrackerCard from '@/components/dashboard/TimeTrackerCard';
import PageContainer from '@/components/layout/PageContainer';
import { CoupleProvider } from '@/contexts/CoupleContext';

export const metadata: Metadata = {
  title: 'Dashboard | Couples Corner',
  description: '',
};

export default async function DashboardPage() {
  const couple = await getCouple();

  return (
    <CoupleProvider couple={couple}>
      <PageContainer className="py-10 sm:py-16 md:py-20 lg:py-24">
        <TimeTrackerCard />
        <QuickNavGrid />
      </PageContainer>
    </CoupleProvider>
  );
}
