'use client';

import FeaturesGrid from '@/components/landing/FeaturesGrid';
import Hero from '@/components/landing/Hero';
import LandingCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';
import MomentCard from '@/components/moments/MomentCard';
import { moments } from '@/data/moments';
export default function Landing() {
  return (
    <>
      <Hero />
      <Divider />
      <MomentCard moment={moments[0]} />
      <FeaturesGrid />
      <Divider />
      <LandingCTA />
    </>
  );
}
