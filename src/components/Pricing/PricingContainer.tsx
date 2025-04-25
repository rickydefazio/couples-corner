'use client';

import BillingToggle from '@/components/pricing/BillingToggle';
import PricingTierCards from '@/components/pricing/PricingTierCards';
import { useState } from 'react';

export default function PricingContainer() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <>
      <BillingToggle isYearly={isYearly} setIsYearly={setIsYearly} />
      <PricingTierCards isYearly={isYearly} />
    </>
  );
}
