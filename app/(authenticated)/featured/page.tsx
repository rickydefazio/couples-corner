import { getCouple } from '@/app/_actions/getCouple';
import { getMomentExperienceStatus } from '@/app/_actions/getMomentExperienceStatus';
import Moment from '@/components/moment/Moment';
import { coreCollection } from '@/lib/data/coreCollection';
import { getCurrentFeaturedMoment } from '@/utils/getCurrentFeaturedMoment';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Featured | Couples Corner',
  description: 'Featured moments from Couples Corner',
};

/**
 * This page showcases a moment from the core collection every month.
 */
export default async function FeaturedPage() {
  const featuredMoment = getCurrentFeaturedMoment(coreCollection);
  if (!featuredMoment) return notFound();

  // The page will fail if getCouple fails (e.g., auth error),
  // which is appropriate and will be caught by an error.tsx boundary.
  const couple = await getCouple();

  // The hasExperienced check gracefully degrades to `false` on failure,
  // preventing the page from crashing for non-critical data.
  const hasExperienced = await getMomentExperienceStatus(
    couple.id,
    featuredMoment.id
  );

  return <Moment moment={featuredMoment} hasExperienced={hasExperienced} />;
}
