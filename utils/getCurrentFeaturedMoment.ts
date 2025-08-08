import { type MomentType } from '@/lib/data/types';
import { getDateInNY } from '@/utils/getDateInNY';

/**
 * Determines which moment should be featured for the current month.
 */
export const getCurrentFeaturedMoment = (
  moments: readonly MomentType[]
): MomentType | null => {
  if (moments.length === 0) return null;

  const nowNY = getDateInNY();
  const monthIndex = nowNY.getFullYear() * 12 + nowNY.getMonth(); // stable counter
  const idx = monthIndex % moments.length;
  return moments[idx];
};
