import PricingTierCard from './PricingTierCard';

export default function PricingTierCards({ isYearly }: { isYearly: boolean }) {
  const freeFeatures = [
    { text: 'Digital Relationship Footprint' },
    { text: 'Time in Love' },
    { text: 'Milestone Achievements w/ Highlight Journal' },
    { text: '1 Monthly Couple Challenge' },
    { text: 'Basic Experience with Occasional Ads' },
  ];

  const premiumFeatures = [
    { text: 'Everything in Basic' },
    { text: 'Milestone Achievements w/ Photo Highlights' },
    { text: '3 Monthly Couple Challenges' },
    { text: 'Daily Relationship Insights' },
    { text: 'Ad-Free Experience' },
  ];

  return (
    <div className="flex flex-col items-center justify-center gap-8 p-2 md:flex-row md:items-stretch">
      <PricingTierCard
        title="Basic"
        price="Free"
        description="Start your relationship journey with the basics!"
        features={freeFeatures}
        buttonText="Get Started"
        isPremium={false}
        isYearly={isYearly}
      />

      <PricingTierCard
        title="Premium"
        price={isYearly ? '$3.99' : '$4.99'}
        description="Everything you need to enrich your relationship!"
        features={premiumFeatures}
        buttonText={isYearly ? 'Subscribe Yearly' : 'Subscribe Monthly'}
        isPremium={true}
        isYearly={isYearly}
      />
    </div>
  );
}
