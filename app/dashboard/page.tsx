import { Metadata } from 'next/types';

import QuickNavGrid from '@/components/dashboard/QuickNavGrid';
import TimeTrackerCard from '@/components/dashboard/TimeTrackerCard';
import UpcomingReminders from '@/components/dashboard/UpcomingReminders';
import PageContainer from '@/components/layout/PageContainer';
import CelebrationIdea from '@/components/memories/CelebrationIdea';

export const metadata: Metadata = {
  title: 'Dashboard | Couples Corner',
  description: 'Your relationship dashboard.',
};

export default function DashboardPage() {
  return (
    <PageContainer className="py-10 sm:py-16 md:py-20 lg:py-24">
      <TimeTrackerCard />

      <QuickNavGrid />

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <UpcomingReminders className="md:col-span-1" />
        <CelebrationIdea className="md:col-span-2" />
      </div>
    </PageContainer>
  );
}
