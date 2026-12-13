import Moment from '@/components/moment/Moment';
import { coreCollection } from '@/lib/data/coreCollection';
import { getCurrentFeaturedMoment } from '@/utils/getCurrentFeaturedMoment';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';

export const metadata: Metadata = {
  title: 'Featured | Couples Corner',
  description: 'Featured moments from Couples Corner',
};

/**
 * This page showcases a moment from the core collection every month.
 */
export default async function FeaturedPage() {
  // Select the current month at request time, even for guests.
  await connection();

  const featuredMoment = getCurrentFeaturedMoment(coreCollection);
  if (!featuredMoment) return notFound();

  return <Moment moment={featuredMoment} />;
}
