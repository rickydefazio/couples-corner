import PageContainer from '@/components/layout/PageContainer';
import MomentCollection from '@/components/moment/MomentCollection';
import { notFound } from 'next/navigation';
import { Metadata } from 'next/types';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const { collection } = await params;

  if (collection !== 'core') {
    return {
      title: 'Collection Not Found | Couples Corner',
    };
  }

  return {
    title: `Core Collection | Couples Corner`,
    description: 'Core Collection',
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;

  if (collection !== 'core') notFound();

  return (
    <PageContainer>
      <div className="mx-auto py-12">
        <MomentCollection />
      </div>
    </PageContainer>
  );
}
