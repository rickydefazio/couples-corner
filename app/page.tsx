import Hero from '@/components/dashboard/home/Hero';
import HomeCTA from '@/components/dashboard/home/HomeCTA';
import FAQ from '@/components/FAQ';
import FeaturesGrid from '@/components/FeaturesGrid';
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
