'use client';

import TimeBoxContainer from '@/components/dashboard/TimeBoxContainer';
import TimeHeading from '@/components/dashboard/TimeHeading';
import { useCoupleContext } from '@/contexts/CoupleContext';

export default function TimeTrackerCard() {
  const { relationshipStartDate, coupleName } = useCoupleContext();

  return (
    <div className="flex w-full justify-center">
      <div className="relative mb-14 overflow-hidden rounded-3xl bg-gradient-to-br from-white to-red-50 p-8 shadow-lg sm:mb-16 md:mb-18 md:p-12 lg:mb-20 xl:mb-22">
        <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-red-100/50"></div>
        <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-red-100/50"></div>

        <div className="relative flex flex-col items-center justify-center p-2">
          <TimeHeading coupleName={coupleName} />

          <TimeBoxContainer relationshipStartDate={relationshipStartDate} />
        </div>
      </div>
    </div>
  );
}
