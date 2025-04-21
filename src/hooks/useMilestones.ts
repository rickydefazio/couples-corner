'use client';

import { useState, useCallback, useMemo, useEffect } from 'react';

export function useMilestones(startDateStr: string) {
  const [completedYears, setCompletedYears] = useState(0);

  const startDate = useMemo(() => new Date(startDateStr), [startDateStr]);

  const updateMilestones = useCallback(() => {
    const now = new Date();
    const millisecondsPassed = now.getTime() - startDate.getTime();
    const daysPassed = millisecondsPassed / (1000 * 60 * 60 * 24);
    const yearsPassed = daysPassed / 365.25;
    setCompletedYears(Math.floor(yearsPassed));
  }, [startDate]);

  useEffect(() => {
    updateMilestones();

    const interval = setInterval(() => {
      updateMilestones();
    }, 1000);

    return () => clearInterval(interval);
  }, [updateMilestones]);

  return { completedYears };
}
