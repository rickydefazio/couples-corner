'use client';

import PricingTierCard from './PricingTierCard';

export default function PricingTierCards({
  freeFeatures,
  premiumFeatures,
  isYearly
}: {
  freeFeatures: { text: string }[];
  premiumFeatures: { text: string }[];
  isYearly: boolean;
}) {
  return (
    <div className='flex flex-col md:flex-row gap-8 justify-center'>
      <PricingTierCard
        title='Basic'
        price='Free'
        description='Start your relationship journey with the basics'
        features={freeFeatures}
        buttonText='Get Started'
        isPremium={false}
      />

      <PricingTierCard
        title='Premium'
        price={isYearly ? '$47.99' : '$4.99'}
        pricePeriod={isYearly ? '/year' : '/month'}
        description='Everything you need to enrich your relationship'
        features={premiumFeatures}
        buttonText={isYearly ? 'Subscribe Yearly' : 'Subscribe Monthly'}
        isPremium={true}
      />
    </div>
  );
}
