'use client';

import { useState } from 'react';

import BillingToggle from '@/components/Pricing/BillingToggle';
import FAQ from '@/components/FAQ';
import PricingHeading from '@/components/Pricing/PricingHeading';
import PricingTierCards from '@/components/Pricing/PricingTierCards';
import TestimonialCarousel from '@/components/TestimonialCarousel';

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <>
      <PricingHeading />
      <BillingToggle isYearly={isYearly} setIsYearly={setIsYearly} />
      <PricingTierCards isYearly={isYearly} />

      {/* TODO: Add social proof component here */}
      <FAQ />
      <TestimonialCarousel />
    </>
  );
}
