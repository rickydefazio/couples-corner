import { clsx, type ClassValue } from 'clsx';
import { differenceInDays, isBefore } from 'date-fns';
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

export const getDaysUntilNextMonth = () => {
  const today = new Date();
  const firstOfNextMonth = new Date(
    today.getFullYear(),
    today.getMonth() + 1,
    1
  );
  return differenceInDays(firstOfNextMonth, today);
};
