import { Metadata } from 'next';

import FAQ from '@/components/FAQ';
import Divider from '@/components/layout/Divider';
import PageContainer from '@/components/layout/PageContainer';
import PricingContainer from '@/components/pricing/PricingContainer';
import PricingHeading from '@/components/pricing/PricingHeading';
import Stats from '@/components/Stats';
import TestimonialCarousel from '@/components/TestimonialCarousel';

export const metadata: Metadata = {
  title: 'Pricing | Couples Corner',
  description: 'Pricing for Couples Corner',
};

export default function PricingPage() {
  return (
    <PageContainer className="py-20 sm:py-26 md:py-32 lg:py-36 xl:py-40">
      <PricingHeading />
      <PricingContainer />
      <Stats />
      <TestimonialCarousel />
      <Divider />
      <FAQ />
    </PageContainer>
  );
}
