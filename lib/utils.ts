import { TZDate } from '@date-fns/tz';
import { clsx, type ClassValue } from 'clsx';
import {
  addMonths,
  differenceInDays,
  isBefore,
  startOfDay,
  startOfMonth,
} from 'date-fns';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const parseLocalDate = (dateString: string): Date => {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
};

// Calculate based on user's local time
export const getDaysUntilNextAnniversary = (startDate?: string) => {
  if (!startDate) return 0;

  const today = startOfDay(new Date());

  const relationshipStart = parseLocalDate(startDate);

  const currentYear = today.getFullYear();
  const anniversaryThisYear = startOfDay(
    new Date(
      currentYear,
      relationshipStart.getMonth(),
      relationshipStart.getDate()
    )
  );

  // Determine the next anniversary
  const nextAnniversary = isBefore(anniversaryThisYear, today)
    ? startOfDay(
        new Date(
          currentYear + 1,
          relationshipStart.getMonth(),
          relationshipStart.getDate()
        )
      )
    : anniversaryThisYear;

  return differenceInDays(nextAnniversary, today);
};

export const getDateInNY = (date: Date = new Date()) => {
  return new TZDate(date, 'America/New_York');
};

// All users should see the same time remaining for the featured moment (America/New_York)
export const daysUntilNextFeaturedMoment = () => {
  const todayInNY = startOfDay(getDateInNY());
  const nextMonth = addMonths(todayInNY, 1);
  const startOfNextMonth = startOfMonth(nextMonth);

  return differenceInDays(startOfNextMonth, todayInNY);
};
