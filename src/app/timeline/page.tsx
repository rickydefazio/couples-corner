import React from 'react';

import MilestoneSection from '@/components/Milestones/MilestoneSection';
import TimeTrackerCard from '@/components/TimeTrackerCard';
import Divider from '@/components/Layout/Divider';
export default function Timeline() {
  const startDate = '2022-07-30T00:00:00'; // Our First Date

  return (
    <>
      <TimeTrackerCard startDate={startDate} />
      <Divider />
      <MilestoneSection startDate={startDate} />
    </>
  );
}
