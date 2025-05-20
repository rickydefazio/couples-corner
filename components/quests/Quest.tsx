'use client';

import AboutSection from '@/components/quests/AboutSection';
import BackToQuests from '@/components/quests/BackToQuests';
import BenefitsSection from '@/components/quests/BenefitsSection';
import CompletionSection from '@/components/quests/CompletionSection';
import DiscussionPromptsSection from '@/components/quests/DiscussionPromptsSection';
import InstructionsSection from '@/components/quests/InstructionsSection';
import KeyInformationSection from '@/components/quests/KeyInformationSection';
import RelationshipScienceSection from '@/components/quests/RelationshipScienceSection';
import SpicyOptionSection from '@/components/quests/SpicyOptionSection';
import SupplySection from '@/components/quests/SupplySection';
import { QuestType } from '@/data/quests';
import HeroSection from './HeroSection';

interface QuestProps {
  quest: QuestType;
}

export default function Quest({ quest }: QuestProps) {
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
  } = quest;

  return (
    <div className="mx-auto max-w-4xl">
      <BackToQuests />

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

        <CompletionSection />
      </div>
    </div>
  );
}
