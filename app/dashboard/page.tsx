import { Metadata } from 'next/types';

import MilestoneSection from '@/components/dashboard/MilestoneSection';
import TimeTrackerCard from '@/components/dashboard/TimeTrackerCard';
import Divider from '@/components/layout/Divider';

export const metadata: Metadata = {
  title: 'Dashboard | Couples Corner',
  description: 'Track your love story together, one milestone at a time.',
};

export default function DashboardPage() {
  return (
    <>
      <TimeTrackerCard />
      <Divider />
      <MilestoneSection />
    </>
  );
}
