'use client';

import PricingBillingToggle from '@/components/Pricing/PricingBillingToggle';
import FloatingHearts from '@/components/FloatingHearts';
import PricingFAQ from '@/components/Pricing/PricingFAQ';
import PricingHeading from '@/components/Pricing/PricingHeading';
import PricingTestimonials from '@/components/Pricing/PricingTestimonials';
import PricingTierCards from '@/components/Pricing/PricingTierCards';
import { useState } from 'react';

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  const toggleBilling = () => {
    setIsYearly(!isYearly);
  };

  // Feature lists
  const freeFeatures = [
    { text: 'Time in Love' },
    { text: 'Milestone Achievements w/ Highlight Journal' },
    { text: '4 Couple Challenges' },
    { text: 'Ad-Supported Experience' }
  ];

  const premiumFeatures = [
    { text: 'Everything in Basic' },
    { text: 'Milestone Achievements w/ Photo Highlights' },
    { text: 'Monthly Custom Couple Challenges' },
    { text: 'Daily Relationship Quotes/Affirmations' },
    { text: 'Ad-Free Experience' }
  ];

  return (
    <>
      <FloatingHearts />

      <PricingHeading />

      <PricingBillingToggle isYearly={isYearly} toggleBilling={toggleBilling} />

      <PricingTierCards
        freeFeatures={freeFeatures}
        premiumFeatures={premiumFeatures}
        isYearly={isYearly}
      />

      <PricingFAQ />

      <PricingTestimonials />
    </>
  );
}
