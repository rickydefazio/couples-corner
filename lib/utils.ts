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

// Function to get tag colors based on the label
export const getTagColors = (label: string) => {
  // Budget tags
  if (['Free', 'Low', 'Medium', 'High'].includes(label)) {
    return 'bg-green-100 text-green-700';
  }
  // Duration tags
  if (
    ['1-2 Hours', '2-3 Hours', '3-4 Hours', 'Half Day', 'Full Day'].includes(
      label
    )
  ) {
    return 'bg-blue-100 text-blue-700';
  }
  // Location tags
  if (['Indoor', 'Outdoor'].includes(label)) {
    return 'bg-purple-100 text-purple-700';
  }
  // Time tags
  if (['Daytime', 'Nighttime', 'Any Time'].includes(label)) {
    return 'bg-orange-100 text-orange-700';
  }
  // Special gradient effect for type tags (anything else)
  return 'bg-gradient-to-r from-violet-500 via-purple-500 to-indigo-500 text-white shadow-lg shadow-purple-500/25 ring-1 ring-white/20';
};
