import { Metadata } from 'next/types';

import ChallengeCollection from '@/components/challenges/ChallengeCollection';
import ChallengeHeading from '@/components/challenges/ChallengeHeading';
import CTA from '@/components/CTA';
import Divider from '@/components/layout/Divider';

export const metadata: Metadata = {
  title: 'Challenges | Couples Corner',
  description: 'Complete challenges that strengthen your relationship.',
};

export default function ChallengePage() {
  return (
    <>
      <ChallengeHeading />
      <Divider />

      <ChallengeCollection />

      <Divider />

      {/* Premium members should see Relationship Insights */}
      <CTA
        title="Did you know..."
        description={`Premium challenges include a 🌶️ meter! Add to the adventures with fun, new, and suggestive challenges.`}
        buttonText="Upgrade Today"
      />
    </>
  );
}
