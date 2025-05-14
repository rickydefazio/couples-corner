import ChallengeCard from '@/components/challenges/ChallengeCard';

import { challenges } from '@/data/challenges';

export default function ChallengeCollection() {
  return (
    <section className="my-16 grid grid-cols-1 justify-items-center gap-6 px-2 py-4 sm:grid-cols-2 lg:grid-cols-3">
      {challenges.map((challenge) => (
        <ChallengeCard key={challenge.id} challenge={challenge} />
      ))}
    </section>
  );
}
