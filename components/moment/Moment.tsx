'use client';

import PageContainer from '@/components/layout/PageContainer';
import CompletionSection from '@/components/moment/CompletionSection';
import DiscussionPrompts from '@/components/moment/DiscussionPrompts';
import InstructionsSection from '@/components/moment/InstructionsSection';
import IntimacyOptionSection from '@/components/moment/IntimacyOptionSection';
import { type MomentType } from '@/lib/data/types';
import { generateTags } from '@/utils/generateTags';
import HeroSection from './HeroSection';

interface MomentProps {
  moment: MomentType;
  hasExperienced: boolean;
}

export default function Moment({ moment, hasExperienced }: MomentProps) {
  const { id, title, image, instructions, intimacyOption, discussionPrompts } =
    moment;

  return (
    <PageContainer className="py-12">
      <div className="mx-auto max-w-4xl">
        <HeroSection title={title} tags={generateTags(moment)} image={image} />

        <div className="space-y-6">
          <div className="relative rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
            <InstructionsSection instructions={instructions} />
          </div>

          <div className="space-y-2">
            <IntimacyOptionSection intimacyOption={intimacyOption} />
            <DiscussionPrompts discussionPrompts={discussionPrompts} />
          </div>

          {!hasExperienced && <CompletionSection momentId={id} />}
        </div>
      </div>
    </PageContainer>
  );
}
