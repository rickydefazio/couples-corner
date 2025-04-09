'use client';

import { useState, useCallback, useMemo } from 'react';

export function useAchievements(startDateStr: string) {
  const [completedYears, setCompletedYears] = useState(0);

  const startDate = useMemo(() => new Date(startDateStr), [startDateStr]);

  const updateAchievements = useCallback(() => {
    const now = new Date();
    const millisecondsPassed = now.getTime() - startDate.getTime();
    const daysPassed = millisecondsPassed / (1000 * 60 * 60 * 24);
    const yearsPassed = daysPassed / 365.25;
    setCompletedYears(Math.floor(yearsPassed));
  }, [startDate]);

  return { completedYears, updateAchievements };
}
