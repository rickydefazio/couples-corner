import Moment from '@/components/moment/Moment';
import { requireOnboardedUser } from '@/lib/auth';
import { collections } from '@/lib/data/collections';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string; slug: string }>;
}): Promise<Metadata> {
  await requireOnboardedUser();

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
  await requireOnboardedUser();

  const { collection, slug } = await params;
  const collectionData = collections.find((c) => c.name === collection);
  const moment = collectionData?.data.find((m) => m.slug === slug);

  if (!collectionData || !moment) return notFound();

  return <Moment moment={moment} />;
}
