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

interface TimeData {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function useTimeTracking(startDateStr: string) {
  const [timeData, setTimeData] = useState<TimeData | null>(null);

  // Parse the date only once and memoize
  const startDate = useRef<Date>(new Date(startDateStr));

  // Store interval references
  const secondsIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const midnightTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Memoize the updateTimeData function to prevent unnecessary recalculations
  const updateTimeData = useCallback(() => {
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

    // Calculate time from start of today
    const todayStart = startOfDay(now);

    // Direct calculation of hours, minutes, seconds within the current day
    const hours = differenceInHours(now, todayStart);
    const hoursStart = new Date(now);
    hoursStart.setMinutes(0, 0, 0);
    const minutes = differenceInMinutes(now, hoursStart);

    const minutesStart = new Date(now);
    minutesStart.setSeconds(0, 0);
    const seconds = differenceInSeconds(now, minutesStart);

    setTimeData({ years, months, days, hours, minutes, seconds });
  }, []);

  useEffect(() => {
    // Reset refs when startDateStr changes
    startDate.current = parseISO(startDateStr);

    // Validate the start date
    if (!isValid(startDate.current)) {
      console.error(
        'Invalid start date provided to useTimeTracking:',
        startDateStr
      );
      return;
    }

    // Ensure start date has time set to midnight if not already
    if (
      startDate.current.getHours() !== 0 ||
      startDate.current.getMinutes() !== 0 ||
      startDate.current.getSeconds() !== 0
    ) {
      startDate.current = startOfDay(startDate.current);
    }

    // Initial calculation
    updateTimeData();

    // Clean up previous intervals if they exist
    if (secondsIntervalRef.current) clearInterval(secondsIntervalRef.current);
    if (midnightTimeoutRef.current) clearTimeout(midnightTimeoutRef.current);

    // Update every second for real-time tracking
    secondsIntervalRef.current = setInterval(updateTimeData, 1000);

    // Schedule update at midnight for date changes
    const setupMidnightUpdate = () => {
      const now = new Date();
      const tomorrow = startOfDay(new Date(now));
      tomorrow.setDate(tomorrow.getDate() + 1);

      const msTillMidnight = tomorrow.getTime() - now.getTime();

      midnightTimeoutRef.current = setTimeout(() => {
        // Update at midnight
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
  }, [startDateStr, updateTimeData]);

  return { timeData };
}
