'use client';

import { motion } from 'motion/react';

import PricingTierCard from '@/components/pricing/PricingTierCard';

export default function PricingTierCards({ isYearly }: { isYearly: boolean }) {
  // TODO: Add to a configuration file
  const freeFeatures = [
    { text: 'Relationship Duration Tracker' },
    { text: 'Connection Quests' },
  ];

  const premiumFeatures = [
    { text: 'Everything in First Spark' },
    { text: 'Personalized Quests' },
    { text: '100% Ad-Free Experience' },
    { text: 'Priority Access to All New Features' },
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
        title="First Spark"
        price="Free"
        description="Start your relationship journey with the basics!"
        features={freeFeatures}
        buttonText="Get Started"
        isPremium={false}
        isYearly={isYearly}
        index={0}
      />
      <PricingTierCard
        key={`premium-${isYearly ? 'yearly' : 'monthly'}`}
        title="Eternal Flame"
        price={isYearly ? '$6.99' : '$9.99'}
        description="Everything you need to enrich your relationship!"
        features={premiumFeatures}
        buttonText={isYearly ? 'Subscribe Yearly' : 'Subscribe Monthly'}
        isPremium={true}
        isYearly={isYearly}
        index={1}
      />
    </motion.div>
  );
}
