'use client';

import BackToQuests from '@/components/quests/BackToQuests';
import CompletionSection from '@/components/quests/CompletionSection';
import DiscussionPromptsSection from '@/components/quests/DiscussionPromptsSection';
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
    <div className="mx-auto">
      <BackToQuests />

      <HeroSection title={title} tags={tags} image={image} />

      <div className="space-y-8 rounded-xl border border-slate-100 bg-white p-4 shadow-lg transition-all duration-300 hover:shadow-xl sm:p-6 md:p-8">
        <InstructionsSection instructions={instructions} />

        {spicyOption && (
          <>
            <hr className="border-t border-slate-200" />
            <SpicyOptionSection spicyOption={spicyOption} />
          </>
        )}

        <hr className="border-t border-slate-200" />

        <DiscussionPromptsSection discussionPrompts={discussionPrompts} />

        <CompletionSection />
      </div>
    </div>
  );
}
