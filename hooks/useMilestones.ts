'use client';

import { differenceInYears, isValid, parseISO } from 'date-fns';
import { useEffect, useState } from 'react';

export function useMilestones(startDateStr: string) {
  const [completedYears, setCompletedYears] = useState(0);

  // Calculate milestone data only on initial render and when startDateStr changes
  useEffect(() => {
    const startDate = parseISO(startDateStr);

    if (!isValid(startDate)) {
      console.error(
        'Invalid start date provided to useMilestones:',
        startDateStr
      );
      return;
    }

    const years = differenceInYears(new Date(), startDate);
    setCompletedYears(years);
  }, [startDateStr]);

  return { completedYears };
}
