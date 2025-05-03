import FAQ from '@/components/FAQ';
import FeaturesGrid from '@/components/FeaturesGrid';
import Hero from '@/components/home/Hero';
import HomeCTA from '@/components/home/HomeCTA';
import HowItWorks from '@/components/HowItWorks';
import Divider from '@/components/layout/Divider';
import PricingContainer from '@/components/pricing/PricingContainer';
import ValueProposition from '@/components/ValueProposition';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Divider />
      {/* DEMO VIDEO HERE */}
      <ValueProposition />
      <Divider />
      <FeaturesGrid />
      <Divider />
      <HowItWorks />
      <Divider />
      <PricingContainer />
      <Divider />
      <FAQ />
      <Divider />
      <HomeCTA />
    </>
  );
}
