import { clsx, type ClassValue } from 'clsx';
import {
  differenceInDays,
  differenceInYears,
  format,
  isBefore,
  parseISO,
} from 'date-fns';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  const date = parseISO(dateString);
  return format(date, 'MMMM d, yyyy');
}

export const mapCategoryToIconName = (category: string) => {
  switch (category) {
    case 'romantic':
      return 'HeartPulse';
    case 'travel':
      return 'Plane';
    case 'family':
      return 'Users';
    case 'financial':
      return 'CircleDollarSign';
    case 'parenting':
      return 'Baby';
    case 'milestone':
      return 'Gem';
    case 'dinner':
      return 'Utensils';
    case 'movie':
      return 'Film';
    case 'music':
      return 'Music';
    case 'art':
      return 'PaintRoller';
    case 'commitment':
      return 'Gem';
    case 'other':
    default:
      return 'Heart';
  }
};

export const getDaysUntilNextAnniversary = (startDate: string) => {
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

export function calculateCompletedYears(startDateStr: string): number {
  const startDate = parseISO(startDateStr);

  return differenceInYears(new Date(), startDate);
}
