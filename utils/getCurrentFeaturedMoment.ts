import { type MomentType } from '@/lib/data/types';

/**
 * Determines which moment should be featured for the current month.
 */
export const getCurrentFeaturedMoment = (
  moments: readonly MomentType[]
): MomentType | null => {
  if (moments.length === 0) return null;

  return moments.find((moment) => moment.isFeatured) ?? null;
};
