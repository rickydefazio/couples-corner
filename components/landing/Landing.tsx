'use client';

import FAQ from '@/components/FAQ';
import FeaturesGrid from '@/components/landing/FeaturesGrid';
import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import HomeCTA from '@/components/landing/LandingCTA';
import ValueProposition from '@/components/landing/ValueProposition';
import Divider from '@/components/layout/Divider';
import PricingContainer from '@/components/pricing/PricingContainer';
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
