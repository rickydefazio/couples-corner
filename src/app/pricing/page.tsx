'use client';
import { useState } from 'react';

import FAQ from '@/components/FAQ';
import Divider from '@/components/layout/Divider';
import BillingToggle from '@/components/pricing/BillingToggle';
import PricingHeading from '@/components/pricing/PricingHeading';
import PricingTierCards from '@/components/pricing/PricingTierCards';
import Stats from '@/components/Stats';
import TestimonialCarousel from '@/components/TestimonialCarousel';

// TODO: Add metadata
export default function Pricing() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <>
      <PricingHeading />
      <BillingToggle isYearly={isYearly} setIsYearly={setIsYearly} />
      <PricingTierCards isYearly={isYearly} />
      <Stats />
      <TestimonialCarousel />
      <Divider />
      <FAQ />
    </>
  );
}
