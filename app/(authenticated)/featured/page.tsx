import Moment from '@/components/moment/Moment';
import { requireOnboardedUser } from '@/lib/auth';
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
  await requireOnboardedUser();

  const featuredMoment = getCurrentFeaturedMoment(coreCollection);
  if (!featuredMoment) return notFound();

  return <Moment moment={featuredMoment} />;
}
