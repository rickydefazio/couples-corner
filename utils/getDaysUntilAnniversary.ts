import { differenceInDays, isBefore, startOfDay } from 'date-fns';
import { parseLocalDate } from './parseLocalDate';

// Calculate based on user's local time
export const getDaysUntilAnniversary = (startDate: string) => {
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

  // The relationship start itself isn't an anniversary.
  const nextAnniversary =
    currentYear === relationshipStart.getFullYear() ||
    isBefore(anniversaryThisYear, today)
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
