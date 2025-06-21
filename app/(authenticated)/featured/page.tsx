import Moment from '@/components/moment/Moment';
import { coreCollection } from '@/lib/data/coreCollection';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Featured | Couples Corner',
  description: 'Featured moments from Couples Corner',
};

/**
 * This page showcases a moment from the core collection every month.
 */
export default function FeaturedPage() {
  const featuredMoment = coreCollection.find((m) => m.isFeatured);

  if (!featuredMoment) return notFound();

  return <Moment moment={featuredMoment} />;
}
