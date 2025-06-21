import Moment from '@/components/moment/Moment';
import { collections } from '@/lib/data/collections';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string; id: string }>;
}): Promise<Metadata> {
  const { collection, id } = await params;

  const collectionData = collections.find((c) => c.name === collection);
  const moment = collectionData?.data.find((m) => m.id === id);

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
  params: Promise<{ collection: string; id: string }>;
}) {
  const { collection, id } = await params;

  const collectionData = collections.find((c) => c.name === collection);
  const moment = collectionData?.data.find((m) => m.id === id);

  if (!collectionData || !moment) notFound();

  return <Moment moment={moment} />;
}
