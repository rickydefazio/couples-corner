'use client';

import { motion } from 'motion/react';

import PricingTierCard from '@/components/pricing/PricingTierCard';

export default function PricingTierCards() {
  const freeFeatures = [
    { text: 'One new experience every month' },
    { text: 'Relationship dashboard & stats' },
    { text: 'Monthly newsletter delivery' },
    { text: 'Community of couples' },
  ];

  const premiumFeatures = [
    { text: 'All 45+ curated experiences instantly' },
    { text: 'Sort by mood, budget, & time' },
    { text: 'Relationship milestone tracking' },
    { text: 'Priority access to new experiences' },
  ];

  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-8 p-2 sm:p-4 md:flex-row md:items-stretch"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            duration: 0.4,
            ease: 'easeOut',
            staggerChildren: 0.05,
          },
        },
      }}
      initial="hidden"
      animate="visible"
    >
      <PricingTierCard
        title="Monthly Explorer"
        price="Free"
        description="Start your relationship journey with the basics!"
        features={freeFeatures}
        buttonText="Get Started Now"
        isPremium={false}
        index={0}
      />
      <PricingTierCard
        key={'paid-tier'}
        title="Full Library Access"
        price={'$27'}
        description="Everything you need to enrich your relationship!"
        features={premiumFeatures}
        buttonText={'Get Instant Access'}
        isPremium={true}
        index={1}
      />
    </motion.div>
  );
}
