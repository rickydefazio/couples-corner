import {
  addMonths,
  differenceInDays,
  startOfDay,
  startOfMonth,
} from 'date-fns';
import { getDateInNY } from './getDateInNY';

// All users should see the same time remaining for the featured moment (America/New_York)
export const daysUntilNextFeaturedMoment = () => {
  const todayInNY = startOfDay(getDateInNY());
  const nextMonth = addMonths(todayInNY, 1);
  const startOfNextMonth = startOfMonth(nextMonth);

  return differenceInDays(startOfNextMonth, todayInNY);
};
