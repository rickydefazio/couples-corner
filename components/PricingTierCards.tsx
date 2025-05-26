'use client';

import { motion } from 'motion/react';

import PricingTierCard from '@/components/PricingTierCard';

export default function PricingTierCards() {
  const freeFeatures = [
    { text: 'One new experience every month' },
    { text: 'Relationship dashboard & stats' },
    { text: 'Monthly newsletter delivery' },
  ];

  const premiumFeatures = [
    { text: '45+ experiences ready when you are' },
    { text: 'No more "what should we do" conversations' },
    { text: 'Sort by mood, budget, & time' },
    { text: 'Loyalty discounts on future purchases' },
    { text: 'Priority access to new features' },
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
        description="Perfect for breaking routine"
        features={freeFeatures}
        buttonText="Get Started Now"
        isPremium={false}
        index={0}
      />
      <PricingTierCard
        key={'paid-tier'}
        title="Core Collection Access"
        price={'$27'}
        description="For couples ready to transform their relationship"
        features={premiumFeatures}
        buttonText={'Get Instant Access'}
        isPremium={true}
        index={1}
      />
    </motion.div>
  );
}
