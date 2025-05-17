'use client';

import FAQ from '@/components/FAQ';
import FeaturesGrid from '@/components/FeaturesGrid';
import HowItWorks from '@/components/HowItWorks';
import Hero from '@/components/landing/Hero';
import HomeCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';
import PricingContainer from '@/components/pricing/PricingContainer';
import ValueProposition from '@/components/ValueProposition';
import { useRef } from 'react';

export default function Landing() {
  const howItWorksRef = useRef<HTMLDivElement>(null);

  const scrollToHowItWorks = () => {
    if (howItWorksRef.current) {
      howItWorksRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <>
      <Hero scrollToHowItWorks={scrollToHowItWorks} />
      <Divider />
      <ValueProposition />
      <Divider />
      <FeaturesGrid />
      <Divider />
      <HowItWorks ref={howItWorksRef} />
      <Divider />
      <PricingContainer />
      <Divider />
      <FAQ />
      <Divider />
      <HomeCTA />
    </>
  );
}
