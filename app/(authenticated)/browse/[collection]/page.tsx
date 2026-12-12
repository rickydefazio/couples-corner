import MomentCollection from '@/components/moment/MomentCollection';
import { requireOnboardedUser } from '@/lib/auth';
import { collections } from '@/lib/data/collections';
import { notFound } from 'next/navigation';
import { Metadata } from 'next/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  await requireOnboardedUser();

  const { collection } = await params;

  const isCollectionValid = collections.some((c) => c.name === collection);

  if (!isCollectionValid) {
    return {
      title: 'Collection Not Found | Couples Corner',
    };
  }

  return {
    title: `${collection.charAt(0).toUpperCase() + collection.slice(1)} Collection | Couples Corner`,
    description: `${collection.charAt(0).toUpperCase() + collection.slice(1)} Collection`,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  await requireOnboardedUser();

  const { collection } = await params;

  const collectionData = collections.find((c) => c.name === collection);

  if (!collectionData) notFound();

  return (
    <MomentCollection data={collectionData.data} collection={collection} />
  );
}
