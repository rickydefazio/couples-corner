'use client';

import { useState } from 'react';

import PricingBillingToggle from '@/components/Pricing/PricingBillingToggle';
import PricingFAQ from '@/components/Pricing/PricingFAQ';
import PricingHeading from '@/components/Pricing/PricingHeading';
import PricingTestimonials from '@/components/Pricing/PricingTestimonials';
import PricingTierCards from '@/components/Pricing/PricingTierCards';

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <>
      <PricingHeading />
      <PricingBillingToggle isYearly={isYearly} setIsYearly={setIsYearly} />
      <PricingTierCards isYearly={isYearly} />
      <PricingFAQ />
      <PricingTestimonials />
    </>
  );
}
