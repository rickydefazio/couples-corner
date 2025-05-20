import PageContainer from '@/components/layout/PageContainer';
import Quest from '@/components/quests/Quest';
import { quests } from '@/data/quests';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const challenge = quests.find((c) => c.id === id);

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

  const quest = quests.find((c) => c.id === id);

  if (!quest) notFound();

  return (
    <PageContainer className="py-12">
      <Quest quest={quest} />
    </PageContainer>
  );
}
