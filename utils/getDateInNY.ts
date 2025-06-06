import { TZDate } from '@date-fns/tz';

export const getDateInNY = (date: Date = new Date()) => {
  return new TZDate(date, 'America/New_York');
};
