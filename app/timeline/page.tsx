import { Metadata } from 'next/types';

import Divider from '@/components/layout/Divider';
import MilestoneSection from '@/components/milestones/MilestoneSection';
import TimeTrackerCard from '@/components/time-tracker/TimeTrackerCard';

export const metadata: Metadata = {
  title: 'Timeline | Couples Corner',
  description: 'Track your love story together, one milestone at a time.',
};

export default function TimelinePage() {
  return (
    <>
      <TimeTrackerCard />
      <Divider />
      <MilestoneSection />
    </>
  );
}
