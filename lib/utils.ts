import { clsx, type ClassValue } from 'clsx';
import {
  addMonths,
  differenceInDays,
  isBefore,
  startOfMonth,
  startOfToday,
} from 'date-fns';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getDaysUntilNextAnniversary = (
  startDate: string = new Date().toISOString()
) => {
  const today = new Date();
  const relationshipStartDate = new Date(startDate);

  const anniversaryMonth = relationshipStartDate.getMonth();
  const anniversaryDay = relationshipStartDate.getDate();

  let nextAnniversary = new Date(
    today.getFullYear(),
    anniversaryMonth,
    anniversaryDay
  );

  // If this year's anniversary has already passed, set to next year
  if (isBefore(nextAnniversary, today)) {
    nextAnniversary = new Date(
      today.getFullYear() + 1,
      anniversaryMonth,
      anniversaryDay
    );
  }

  return differenceInDays(nextAnniversary, today);
};

// TODO: This should be standardized to use the same timezone as the server hosting the app (America/New_York)
export const daysUntilNextFeaturedMoment = () => {
  const today = startOfToday();
  const nextMonth = addMonths(today, 1);
  const startOfNextMonth = startOfMonth(nextMonth);

  return differenceInDays(startOfNextMonth, today);
};
