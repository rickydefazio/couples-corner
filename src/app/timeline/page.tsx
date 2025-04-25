import { Metadata } from 'next/types';

import Divider from '@/components/layout/Divider';
import MilestoneSection from '@/components/milestones/MilestoneSection';
import TimeTracker from '@/components/time-tracker/TimeTracker';

export const metadata: Metadata = {
  title: 'Timeline | Couples Corner',
  description: 'Track your love story together, one milestone at a time.',
};

export default function Timeline() {
  const startDate = '2022-07-30T00:00:00';

  return (
    <>
      <TimeTracker startDate={startDate} />
      <Divider />
      <MilestoneSection startDate={startDate} />
    </>
  );
}
