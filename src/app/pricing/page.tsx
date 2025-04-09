'use client';

import PricingBillingToggle from '@/components/Pricing/PricingBillingToggle';
import FloatingHearts from '@/components/FloatingHearts';
import PricingFAQ from '@/components/Pricing/PricingFAQ';
import PricingHeader from '@/components/Pricing/PricingHeader';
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

  // FAQ items
  const faqItems = [
    {
      question: 'How do I switch between Free and Premium?',
      answer:
        'You can upgrade or downgrade at any time from your account settings page.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards, PayPal, and Apple Pay.'
    },
    {
      question: 'Can I cancel my subscription at any time?',
      answer: 'Yes! You can cancel your Premium subscription at any time.'
    }
  ];

  return (
    <div className='bg-gradient-to-br from-gray-100 to-blue-100 p-16 min-h-screen relative'>
      <div className='max-w-5xl mx-auto bg-white rounded-xl p-8 shadow-lg relative z-10 overflow-hidden'>
        <FloatingHearts />

        <PricingHeader />

        <PricingBillingToggle
          isYearly={isYearly}
          toggleBilling={toggleBilling}
        />

        <PricingTierCards
          freeFeatures={freeFeatures}
          premiumFeatures={premiumFeatures}
          isYearly={isYearly}
        />

        <PricingFAQ faqItems={faqItems} />

        <PricingTestimonials />
      </div>
    </div>
  );
}
