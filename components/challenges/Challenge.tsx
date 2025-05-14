'use client';

import AboutSection from '@/components/challenges/AboutSection';
import BackToChallenges from '@/components/challenges/BackToChallenges';
import BenefitsSection from '@/components/challenges/BenefitsSection';
import ChallengeCompletionSection from '@/components/challenges/ChallengeCompletionSection';
import DiscussionPromptsSection from '@/components/challenges/DiscussionPromptsSection';
import InstructionsSection from '@/components/challenges/InstructionsSection';
import KeyInformationSection from '@/components/challenges/KeyInformationSection';
import RelationshipScienceSection from '@/components/challenges/RelationshipScienceSection';
import SpicyOptionSection from '@/components/challenges/SpicyOptionSection';
import SupplySection from '@/components/challenges/SupplySection';
import { ChallengeType } from '@/data/challenges';
import HeroSection from './HeroSection';

interface ChallengeProps {
  challenge: ChallengeType;
}

export default function Challenge({ challenge }: ChallengeProps) {
  const {
    title,
    description,
    tags,
    image,
    about,
    duration,
    supplies,
    instructions,
    difficulty,
    benefits,
    discussionPrompts,
    scienceFact,
    scienceSource,
    spicyOption,
  } = challenge;

  return (
    <div className="mx-auto max-w-4xl">
      <BackToChallenges />

      <HeroSection title={title} tags={tags} image={image} />

      <div className="space-y-8 rounded-xl border border-slate-100 bg-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl sm:p-6 md:p-8">
        <KeyInformationSection
          description={description}
          duration={duration}
          difficulty={difficulty}
        />

        <RelationshipScienceSection
          scienceFact={scienceFact}
          scienceSource={scienceSource}
        />

        <AboutSection about={about} />

        <BenefitsSection benefits={benefits} />

        <SupplySection supplies={supplies} />

        <InstructionsSection instructions={instructions} />

        {spicyOption && (
          <>
            <hr className="border-t border-slate-200" />
            <SpicyOptionSection spicyOption={spicyOption} />
          </>
        )}

        <hr className="border-t border-slate-200" />

        <DiscussionPromptsSection discussionPrompts={discussionPrompts} />

        <hr className="border-t border-slate-200" />

        <ChallengeCompletionSection />
      </div>
    </div>
  );
}
