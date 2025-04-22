import PricingTierCard from "@/components/Pricing/PricingTierCard";

export default function PricingTierCards({ isYearly }: { isYearly: boolean }) {
  const freeFeatures = [
    { text: 'Digital Footprint' },
    { text: 'Relationship Timeline' },
    { text: 'Yearly Milestones with Highlight Journal' },
    { text: '1 Monthly Couple Challenge' },
    { text: 'Challenge Badges' },
    { text: 'Share Journey Directly to Social Media' },
    { text: 'Basic Experience with Occasional Ads' },
  ];

  const premiumFeatures = [
    { text: 'Everything in Basic' },
    { text: 'Yearly Milestones with Photos Entries' },
    { text: '3 Monthly Couple Challenges' },
    { text: 'Exclusive Challenge Badges' },
    { text: 'Valuable Relationship Insights' },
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
