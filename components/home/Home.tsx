'use client';

import FAQ from '@/components/FAQ';
import FeaturesGrid from '@/components/FeaturesGrid';
import Hero from '@/components/home/Hero';
import HomeCTA from '@/components/home/HomeCTA';
import HowItWorks from '@/components/HowItWorks';
import Divider from '@/components/layout/Divider';
import PricingContainer from '@/components/pricing/PricingContainer';
import ValueProposition from '@/components/ValueProposition';
import { useRef } from 'react';

export default function HomePage() {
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
