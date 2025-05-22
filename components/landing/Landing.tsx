'use client';

import FeaturesGrid from '@/components/landing/FeaturesGrid';
import Hero from '@/components/landing/Hero';
import LandingCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';

export default function Landing() {
  return (
    <>
      <Hero />
      <Divider />
      <FeaturesGrid />
      <Divider />
      <LandingCTA />
    </>
  );
}
