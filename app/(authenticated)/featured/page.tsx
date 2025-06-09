import Moment from '@/components/moment/Moment';
import { coreCollection } from '@/data/coreCollection';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Featured | Couples Corner',
  description: 'Featured moments from Couples Corner',
};

export default function FeaturedPage() {
  const featuredMoment = coreCollection.find((m) => m.isFeatured);

  if (!featuredMoment) return notFound();

  return <Moment moment={featuredMoment} />;
}
