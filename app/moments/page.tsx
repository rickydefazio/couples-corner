import { Metadata } from 'next/types';

import PageContainer from '@/components/layout/PageContainer';

import MomentCard from '@/components/moments/MomentCard';
import MomentsHeading from '@/components/moments/MomentsHeading';
import { moments } from '@/data/moments';

export const metadata: Metadata = {
  title: 'Moments | Couples Corner',
  description: 'Capture moments that strengthen your relationship.',
};

export default function MomentsPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <MomentsHeading />

      <MomentCard key={moments[0].id} moment={moments[0]} />
    </PageContainer>
  );
}
