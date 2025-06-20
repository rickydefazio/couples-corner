'use client';

import { parseLocalDate } from '@/utils';
import {
  addMonths,
  addYears,
  differenceInDays,
  differenceInMinutes,
  differenceInMonths,
  differenceInYears,
  isValid,
  startOfDay,
} from 'date-fns';
import { useCallback, useEffect, useRef, useState } from 'react';

interface DateData {
  years: number;
  months: number;
  days: number;
}

interface TimeData {
  hours: number;
  minutes: number;
}

interface DateTimeData extends DateData, TimeData {}

export function useTimeTracking(relationshipStartDate: string) {
  const [dateData, setDateData] = useState<DateData | null>(null);
  const [timeData, setTimeData] = useState<TimeData | null>(null);

  // Storing the start date and timer reference
  const startDate = useRef<Date | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  // Ref to track the current day to detect when we cross midnight
  const lastUpdatedDayRef = useRef<number | null>(null);

  const updateDateData = useCallback(() => {
    if (!startDate.current) return;
    const now = new Date();
    const start = startDate.current;

    const years = differenceInYears(now, start);
    const afterYears = addYears(start, years);
    const months = differenceInMonths(now, afterYears);
    const afterMonths = addMonths(afterYears, months);
    const days = differenceInDays(now, afterMonths);

    setDateData({ years, months, days });
  }, []);

  const updateTimeData = useCallback(() => {
    const now = new Date();
    const todayStart = startOfDay(now);

    const totalMinutes = differenceInMinutes(now, todayStart);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    setTimeData({ hours, minutes });
  }, []);

  useEffect(() => {
    // Cleanup previous timers if the hook re-runs
    if (timerRef.current) clearTimeout(timerRef.current);

    const parsedDate = parseLocalDate(relationshipStartDate);
    if (!isValid(parsedDate)) {
      console.error('Invalid start date provided:', relationshipStartDate);
      return;
    }

    startDate.current = startOfDay(parsedDate);
    lastUpdatedDayRef.current = new Date().getDate();

    // A single, self-correcting timer loop
    const tick = () => {
      const now = new Date();

      // If the day has changed since the last tick, update the date component
      if (lastUpdatedDayRef.current !== now.getDate()) {
        updateDateData();
        lastUpdatedDayRef.current = now.getDate();
      }

      // Always update the time component
      updateTimeData();

      // Schedule the next tick precisely at the start of the next minute
      const msUntilNextMinute =
        60000 - (now.getSeconds() * 1000 + now.getMilliseconds());
      timerRef.current = setTimeout(tick, msUntilNextMinute);
    };

    // Perform initial calculations and start the timer loop
    updateDateData();
    tick();

    // Add a listener to re-sync when the tab becomes visible again
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        if (timerRef.current) clearTimeout(timerRef.current);
        // On returning to the tab, do a full data refresh and restart the timer
        // to ensure data is fresh and correct any "sleep" issues.
        updateDateData();
        tick();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [relationshipStartDate, updateDateData, updateTimeData]);

  const dateTimeData: DateTimeData | null =
    dateData && timeData ? { ...dateData, ...timeData } : null;

  return { dateTimeData };
}
