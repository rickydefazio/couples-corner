import Challenge from '@/components/challenges/Challenge';
import PageContainer from '@/components/layout/PageContainer';
import { challenges } from '@/data/challenges';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const challenge = challenges.find((c) => c.id === id);

  if (!challenge) {
    return {
      title: 'Challenge Not Found | Couples Corner',
    };
  }

  return {
    title: `${challenge.title} | Couples Corner`,
    description: challenge.description,
  };
}

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const challenge = challenges.find((c) => c.id === id);

  if (!challenge) notFound();

  return (
    <PageContainer className="py-12">
      <Challenge challenge={challenge} />
    </PageContainer>
  );
}
