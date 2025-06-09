'use client';

import PageContainer from '@/components/layout/PageContainer';
import CompletionSection from '@/components/moment/CompletionSection';
import DiscussionPrompts from '@/components/moment/DiscussionPrompts';
import InstructionsSection from '@/components/moment/InstructionsSection';
import IntimacyOptionSection from '@/components/moment/IntimacyOptionSection';
import { MomentType } from '@/data/coreCollection';
import { useConfettiFireworks } from '@/hooks/useConfettiFireworks';
import { usePathname } from 'next/navigation';
import HeroSection from './HeroSection';

interface MomentProps {
  moment: MomentType;
}

export default function Moment({ moment }: MomentProps) {
  const {
    title,
    tags,
    image,
    instructions,
    intimacyOption,
    discussionPrompts,
  } = moment;
  const pathname = usePathname();

  useConfettiFireworks(pathname === '/featured');

  return (
    <PageContainer className="py-12">
      <div className="mx-auto max-w-4xl">
        <HeroSection title={title} tags={tags} image={image} />

        <div className="space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm sm:p-6">
            <InstructionsSection instructions={instructions} />
          </div>

          <div className="space-y-2">
            <IntimacyOptionSection intimacyOption={intimacyOption} />
            <DiscussionPrompts discussionPrompts={discussionPrompts} />
          </div>

          <CompletionSection />
        </div>
      </div>
    </PageContainer>
  );
}
