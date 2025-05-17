import { Metadata } from 'next/types';

import ChallengeCollection from '@/components/challenges/ChallengeCollection';
import ChallengesHeading from '@/components/challenges/ChallengesHeading';
import Divider from '@/components/layout/Divider';
import PageContainer from '@/components/layout/PageContainer';
import MarketingCTA from '@/components/MarketingCTA';

export const metadata: Metadata = {
  title: 'Challenges | Couples Corner',
  description: 'Complete challenges that strengthen your relationship.',
};

export default function ChallengesPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <ChallengesHeading />
      <Divider />
      <ChallengeCollection />
      <Divider />
      {/* Premium members should see science-backed facts about doing novel activities together */}
      <MarketingCTA
        title="Did you know..."
        description={`Premium challenges include an optional spicy twist! Add to the adventures with fun, new, and suggestive challenges.`}
        buttonText="Upgrade Today"
      />
    </PageContainer>
  );
}
