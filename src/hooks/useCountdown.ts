import { useState, useCallback, useMemo } from 'react';

interface TimeData {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function useTimeTracker(startDateStr: string) {
  const [timeData, setTimeData] = useState<TimeData | null>(null);

  const parseDate = useCallback((dateStr: string) => {
    const [month, day, year] = dateStr.split('/');
    return new Date(`${year}-${month}-${day}`);
  }, []);

  const startDate = useMemo(
    () => parseDate(startDateStr),
    [parseDate, startDateStr]
  );

  const calculateTimeElapsed = useCallback(() => {
    const now = new Date();
    let diff = now.getTime() - startDate.getTime();

    if (diff < 0) {
      setTimeData({
        years: 0,
        months: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      });
      return;
    }

    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
    diff -= years * (1000 * 60 * 60 * 24 * 365);

    const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
    diff -= months * (1000 * 60 * 60 * 24 * 30);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * (1000 * 60 * 60 * 24);

    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * (1000 * 60 * 60);

    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * (1000 * 60);

    const seconds = Math.floor(diff / 1000);

    setTimeData({ years, months, days, hours, minutes, seconds });
  }, [startDate]);

  return { timeData, calculateTimeElapsed };
}
