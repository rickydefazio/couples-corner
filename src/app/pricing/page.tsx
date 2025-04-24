'use client';
import { useState } from 'react';

import FAQ from '@/components/FAQ';
import Divider from '@/components/Layout/Divider';
import BillingToggle from '@/components/Pricing/BillingToggle';
import PricingHeading from '@/components/Pricing/PricingHeading';
import PricingTierCards from '@/components/Pricing/PricingTierCards';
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
