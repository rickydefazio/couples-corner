import { Metadata } from 'next/types';

import PageContainer from '@/components/layout/PageContainer';

import QuestCard from '@/components/quests/QuestCard';
import QuestsHeading from '@/components/quests/QuestsHeading';
import { quests } from '@/data/quests';

export const metadata: Metadata = {
  title: 'Quests | Couples Corner',
  description: 'Complete quests that strengthen your relationship.',
};

export default function QuestsPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <QuestsHeading />

      <QuestCard key={quests[0].id} quest={quests[0]} />
    </PageContainer>
  );
}
