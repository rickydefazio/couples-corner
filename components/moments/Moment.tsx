'use client';

import InstructionsSection from '@/components/moments/InstructionsSection';
import IntimacyOptionSection from '@/components/moments/IntimacyOptionSection';
import { MomentType } from '@/data/coreCollection';
import HeroSection from './HeroSection';

interface MomentProps {
  moment: MomentType;
}

export default function Moment({ moment }: MomentProps) {
  const { title, tags, image, instructions, intimacyOption } = moment;

  return (
    <div className="mx-auto max-w-4xl">
      <HeroSection title={title} tags={tags} image={image} />

      <div className="space-y-6">
        <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
          <InstructionsSection instructions={instructions} />
        </div>

        <IntimacyOptionSection intimacyOption={intimacyOption} />
      </div>
    </div>
  );
}
