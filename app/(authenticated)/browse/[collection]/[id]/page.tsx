import PageContainer from '@/components/layout/PageContainer';
import Moment from '@/components/moment/Moment';
import { coreCollection } from '@/data/coreCollection';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const moment = coreCollection.find((m) => m.id === id);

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
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const moment = coreCollection.find((m) => m.id === id);

  if (!moment) notFound();

  return (
    <PageContainer className="py-12">
      <Moment moment={moment} />
    </PageContainer>
  );
}
