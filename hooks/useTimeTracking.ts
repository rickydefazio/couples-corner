'use client';

import {
  addDays,
  addMonths,
  addYears,
  differenceInDays,
  differenceInMonths,
  differenceInSeconds,
  differenceInYears,
  isValid,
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

const parseLocalDate = (dateString: string): Date => {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

export function useTimeTracking(relationshipStartDate: string) {
  const [dateData, setDateData] = useState<DateData | null>(null);
  const [timeData, setTimeData] = useState<TimeData | null>(null);

  // Parse the date only once and memoize
  const startDate = useRef<Date>(
    startOfDay(parseLocalDate(relationshipStartDate))
  );

  // Store interval references
  const secondsIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const midnightTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Memoize the date components calculation (years, months, days)
  const updateDateData = useCallback(() => {
    const now = new Date();
    const start = startDate.current;

    // Calculate full years
    const years = differenceInYears(now, start);

    // Calculate remaining months after subtracting full years
    const afterYears = addYears(start, years);
    const months = differenceInMonths(now, afterYears);

    // Calculate remaining days after subtracting years and months
    const afterMonths = addMonths(afterYears, months);
    const days = differenceInDays(now, afterMonths);

    setDateData({ years, months, days });
  }, []);

  // Memoize the time components calculation (hours, minutes, seconds)
  const updateTimeData = useCallback(() => {
    const now = new Date();
    const todayStart = startOfDay(now);

    // Direct calculation of hours, minutes, seconds within the current day
    const totalSeconds = differenceInSeconds(now, todayStart);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    setTimeData({ hours, minutes, seconds });
  }, []);

  useEffect(() => {
    // Parse and set date to start of day when startDateStr changes
    const parsedDate = parseLocalDate(relationshipStartDate);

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
      const tomorrow = startOfDay(addDays(now, 1));

      const msTillMidnight = tomorrow.getTime() - now.getTime();

      midnightTimeoutRef.current = setTimeout(() => {
        // Update both date and time components at midnight
        updateDateData();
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
