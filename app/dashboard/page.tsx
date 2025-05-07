import { Metadata } from 'next/types';

import TimeTrackerCard from '@/components/dashboard/TimeTrackerCard';
import Divider from '@/components/layout/Divider';
import Memory from '@/components/Memory';
import MilestoneSection from '@/components/milestones/MilestoneSection';

export const metadata: Metadata = {
  title: 'Dashboard | Couples Corner',
  description: 'Track your love story together, one milestone at a time.',
};

export default function DashboardPage() {
  return (
    <>
      <TimeTrackerCard />
      <Divider />
      <Memory />
      <Divider />
      <MilestoneSection />
    </>
  );
}
