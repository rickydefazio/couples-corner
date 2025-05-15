import { clsx, type ClassValue } from 'clsx';
import { format, parseISO } from 'date-fns';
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
