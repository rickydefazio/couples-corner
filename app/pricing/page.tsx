import { Metadata } from 'next';

import FAQ from '@/components/FAQ';
import Divider from '@/components/layout/Divider';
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
    <>
      <PricingHeading />
      <PricingContainer />
      <Stats />
      <TestimonialCarousel />
      <Divider />
      <FAQ />
    </>
  );
}
