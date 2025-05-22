'use client';

import BackToQuests from '@/components/quests/BackToQuests';
import CompletionSection from '@/components/quests/CompletionSection';
import InstructionsSection from '@/components/quests/InstructionsSection';
import SpicyOptionSection from '@/components/quests/SpicyOptionSection';
import { QuestType } from '@/data/quests';
import HeroSection from './HeroSection';

interface QuestProps {
  quest: QuestType;
}

export default function Quest({ quest }: QuestProps) {
  const { title, tags, image, instructions, discussionPrompts, spicyOption } =
    quest;

  return (
    <div className="mx-auto max-w-4xl">
      <BackToQuests />

      <HeroSection title={title} tags={tags} image={image} />

      <div className="space-y-6">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
          <InstructionsSection instructions={instructions} />
        </div>

        <SpicyOptionSection spicyOption={spicyOption} />

        {/* <div className="rounded-2xl border border-gray-100 bg-gray-50 p-6">
          <DiscussionPromptsSection discussionPrompts={discussionPrompts} />
        </div>  */}

        <div className="pb-8">
          <CompletionSection />
        </div>
      </div>
    </div>
  );
}
