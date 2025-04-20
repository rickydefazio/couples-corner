import React from 'react';

import AchievementSection from '@/components/Achievements/AchievementSection';
import LoveTrackerCard from '@/components/LoveTrackerCard';

export default function Timeline() {
  const startDate = '2022-07-30T00:00:00'; // Our First Date
  // const startDate = '1987-09-26T00:00:00'; // My Parent's Anniversary

  return (
    <>
      <LoveTrackerCard startDate={startDate} />
      <AchievementSection startDate={startDate} />
    </>
  );
}
