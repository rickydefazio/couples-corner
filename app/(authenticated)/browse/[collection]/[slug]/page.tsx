import { getCouple } from '@/app/_actions/getCouple';
import { getMomentExperienceStatus } from '@/app/_actions/getMomentExperienceStatus';
import Moment from '@/components/moment/Moment';
import { collections } from '@/lib/data/collections';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string; slug: string }>;
}): Promise<Metadata> {
  const { collection, slug } = await params;

  const collectionData = collections.find((c) => c.name === collection);
  const moment = collectionData?.data.find((m) => m.slug === slug);

  if (!moment) {
    return {
      title: 'Moment Not Found | Couples Corner',
    };
  }

  return {
    title: `${moment.title} | Couples Corner`,
    description: moment.description,
  };
}

export default async function MomentPage({
  params,
}: {
  params: Promise<{ collection: string; slug: string }>;
}) {
  const { collection, slug } = await params;
  const collectionData = collections.find((c) => c.name === collection);
  const moment = collectionData?.data.find((m) => m.slug === slug);

  if (!collectionData || !moment) return notFound();

  // The page will fail if getCouple fails (e.g., auth error),
  // which is appropriate and will be caught by an error.tsx boundary.
  const couple = await getCouple();

  // The hasExperienced check gracefully degrades to `false` on failure,
  // preventing the page from crashing for non-critical data.
  const hasExperienced = await getMomentExperienceStatus(couple.id, moment.id);

  return <Moment moment={moment} hasExperienced={hasExperienced} />;
}
