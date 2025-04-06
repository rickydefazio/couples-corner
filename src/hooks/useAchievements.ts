import { useState, useCallback, useMemo } from 'react';

export function useAchievements(startDateStr: string) {
  const [completedYears, setCompletedYears] = useState(0);

  const parseDate = useCallback((dateStr: string) => {
    const [month, day, year] = dateStr.split('/');
    return new Date(`${year}-${month}-${day}`);
  }, []);

  const startDate = useMemo(
    () => parseDate(startDateStr),
    [parseDate, startDateStr]
  );

  const updateAchievements = useCallback(() => {
    const now = new Date();
    const millisecondsPassed = now.getTime() - startDate.getTime();
    const daysPassed = millisecondsPassed / (1000 * 60 * 60 * 24);
    const yearsPassed = daysPassed / 365.25;
    setCompletedYears(Math.floor(yearsPassed));
  }, [startDate]);

  return { completedYears, updateAchievements };
}
