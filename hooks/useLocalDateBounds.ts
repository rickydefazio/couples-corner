'use client';

import { format, startOfToday, subYears } from 'date-fns';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const getToday = () => startOfToday().getTime();

interface LocalDateBounds {
  min: string;
  max: string;
}

/**
 * Returns `yyyy-MM-dd` bounds (today and `yearsBack` years ago) in the user's local timezone.
 *
 * Bounds are `undefined` until mount: "today" on the server (UTC) can be a different day than in
 * the browser, which would cause a hydration mismatch and leave the server's date in the DOM.
 */
export function useLocalDateBounds(
  yearsBack: number
): Partial<LocalDateBounds> {
  const today = useSyncExternalStore(subscribe, getToday, () => null);
  if (today === null) return {};

  return {
    min: format(subYears(today, yearsBack), 'yyyy-MM-dd'),
    max: format(today, 'yyyy-MM-dd'),
  };
}
