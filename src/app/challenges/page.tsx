import ChallengeHeading from '@/components/Challenges/ChallengeHeading';
import ChallengeCollection from '@/components/Challenges/ChallengeCollection';
import CTA from '@/components/CTA';

export default function ChallengePage() {
  return (
    <>
      <ChallengeHeading />

      <ChallengeCollection />

      <CTA
        title="Did you know..."
        description={`Premium challenges include a 🌶️ meter! Add to the adventures with fun, new, and suggestive challenges.`}
        buttonText="Upgrade Today"
      />
    </>
  );
}
