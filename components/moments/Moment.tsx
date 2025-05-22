'use client';

import BackToMoments from '@/components/moments/BackToMoments';
import CompletionSection from '@/components/moments/CompletionSection';
import InstructionsSection from '@/components/moments/InstructionsSection';
import SpicyOptionSection from '@/components/moments/SpicyOptionSection';
import { MomentType } from '@/data/moments';
import HeroSection from './HeroSection';

interface MomentProps {
  moment: MomentType;
}

export default function Moment({ moment }: MomentProps) {
  const { title, tags, image, instructions, discussionPrompts, spicyOption } =
    moment;

  return (
    <div className="mx-auto max-w-4xl">
      <BackToMoments />

      <HeroSection title={title} tags={tags} image={image} />

      <div className="space-y-6">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
          <InstructionsSection instructions={instructions} />
        </div>

        <SpicyOptionSection spicyOption={spicyOption} />

        <div className="pb-8">
          <CompletionSection />
        </div>
      </div>
    </div>
  );
}
