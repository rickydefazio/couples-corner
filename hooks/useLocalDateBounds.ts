'use client';

import { format, startOfToday, subYears } from 'date-fns';
import { useEffect, useState } from 'react';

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
  const [bounds, setBounds] = useState<LocalDateBounds | null>(null);

  useEffect(() => {
    const today = startOfToday();
    setBounds({
      min: format(subYears(today, yearsBack), 'yyyy-MM-dd'),
      max: format(today, 'yyyy-MM-dd'),
    });
  }, [yearsBack]);

  return bounds ?? {};
}
