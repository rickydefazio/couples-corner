'use client';

import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInMonths,
  differenceInSeconds,
  differenceInYears,
  isValid,
  parseISO,
  startOfDay,
} from 'date-fns';
import { useCallback, useEffect, useRef, useState } from 'react';

interface DateTimeData {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface DateData {
  years: number;
  months: number;
  days: number;
}

interface TimeData {
  hours: number;
  minutes: number;
  seconds: number;
}

export function useTimeTracking(relationshipStartDate: string) {
  const [dateData, setDateData] = useState<DateData | null>(null);
  const [timeData, setTimeData] = useState<TimeData | null>(null);

  // Parse the date only once and memoize
  const startDate = useRef<Date>(startOfDay(parseISO(relationshipStartDate)));

  // Store interval references
  const secondsIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const midnightTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Memoize the date components calculation (years, months, days)
  const updateDateData = useCallback(() => {
    const now = new Date();

    // Get full years difference
    const years = differenceInYears(now, startDate.current);

    // Get months difference after subtracting years
    const afterYears = new Date(startDate.current);
    afterYears.setFullYear(afterYears.getFullYear() + years);
    const months = differenceInMonths(now, afterYears);

    // Get days difference after subtracting years and months
    const afterMonths = new Date(afterYears);
    afterMonths.setMonth(afterMonths.getMonth() + months);
    const days = differenceInDays(now, afterMonths);

    setDateData({ years, months, days });
  }, []);

  // Memoize the time components calculation (hours, minutes, seconds)
  const updateTimeData = useCallback(() => {
    const now = new Date();
    const todayStart = startOfDay(now);

    // Direct calculation of hours, minutes, seconds within the current day
    const hours = differenceInHours(now, todayStart);

    const hoursStart = new Date(now);
    hoursStart.setMinutes(0, 0, 0);
    const minutes = differenceInMinutes(now, hoursStart);

    const minutesStart = new Date(now);
    minutesStart.setSeconds(0, 0);
    const seconds = differenceInSeconds(now, minutesStart);

    setTimeData({ hours, minutes, seconds });
  }, []);

  useEffect(() => {
    // Parse and set date to start of day when startDateStr changes
    const parsedDate = parseISO(relationshipStartDate);

    // Validate the start date
    if (!isValid(parsedDate)) {
      console.error(
        'Invalid start date provided to useTimeTracking:',
        relationshipStartDate
      );
      return;
    }

    // Always ensure we're using start of day (00:00:00)
    startDate.current = startOfDay(parsedDate);

    // Initial calculations
    updateDateData();
    updateTimeData();

    // Clean up previous intervals if they exist
    if (secondsIntervalRef.current) clearInterval(secondsIntervalRef.current);
    if (midnightTimeoutRef.current) clearTimeout(midnightTimeoutRef.current);

    // Update time components every second for real-time tracking
    secondsIntervalRef.current = setInterval(updateTimeData, 1000);

    // Schedule update at midnight for date changes
    const setupMidnightUpdate = () => {
      const now = new Date();
      const tomorrow = startOfDay(new Date(now));
      tomorrow.setDate(tomorrow.getDate() + 1);

      const msTillMidnight = tomorrow.getTime() - now.getTime();

      midnightTimeoutRef.current = setTimeout(() => {
        // Update date components at midnight
        updateDateData();
        // Also update time components
        updateTimeData();

        // Recursively setup for the next midnight
        setupMidnightUpdate();
      }, msTillMidnight);
    };

    setupMidnightUpdate();

    // Cleanup all intervals and timeouts
    return () => {
      if (secondsIntervalRef.current) clearInterval(secondsIntervalRef.current);
      if (midnightTimeoutRef.current) clearTimeout(midnightTimeoutRef.current);
    };
  }, [relationshipStartDate, updateDateData, updateTimeData]);

  // Combine the date and time components for the return value
  const dateTimeData: DateTimeData | null =
    dateData && timeData ? { ...dateData, ...timeData } : null;

  return { dateTimeData };
}
