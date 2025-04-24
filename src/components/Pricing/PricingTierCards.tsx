import { motion } from 'motion/react';

import PricingTierCard from '@/components/Pricing/PricingTierCard';

export default function PricingTierCards({ isYearly }: { isYearly: boolean }) {
  // TODO: Pull features from backend
  const freeFeatures = [
    { text: 'Digital Footprint' },
    { text: 'Relationship Timeline' },
    { text: 'Yearly Milestones with Highlight Journal' },
    { text: 'Couple Challenge Starter Pack' },
    { text: 'Share Journey Directly to Social Media' },
    { text: 'Valuable Relationship Insights' },
  ];

  const premiumFeatures = [
    { text: 'Everything in Basic' },
    { text: 'Yearly Milestones with Photos Entries' },
    { text: '3 Monthly Couple Challenges' },
    { text: 'Exclusive Challenge Badges' },
    { text: 'Ad-Free Experience' },
    { text: 'Early Access to New Features' },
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
        exit: {
          opacity: 0,
          transition: {
            duration: 0.3,
            ease: 'easeOut',
          },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      <PricingTierCard
        title="Basic"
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
        title="Premium"
        price={isYearly ? '$3.99' : '$4.99'}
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
