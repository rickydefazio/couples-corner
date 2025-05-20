import { Metadata } from 'next/types';

import Divider from '@/components/layout/Divider';
import PageContainer from '@/components/layout/PageContainer';
import MarketingCTA from '@/components/MarketingCTA';
import QuestCollection from '@/components/quests/QuestCollection';
import QuestsHeading from '@/components/quests/QuestsHeading';

export const metadata: Metadata = {
  title: 'Quests | Couples Corner',
  description: 'Complete quests that strengthen your relationship.',
};

export default function QuestsPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <QuestsHeading />
      <Divider />
      <QuestCollection />
      <Divider />
      {/* Premium members should see science-backed facts about doing novel activities together */}
      <MarketingCTA
        title="Did you know..."
        description={`Premium quests include an optional spicy twist! Add to the adventures with fun, new, and suggestive quests.`}
        buttonText="Upgrade Today"
      />
    </PageContainer>
  );
}
