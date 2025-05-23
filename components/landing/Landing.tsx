'use client';

import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import LandingCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';
import MomentCard from '@/components/moments/MomentCard';
import { moments } from '@/data/moments';
export default function Landing() {
  return (
    <>
      <Hero />

      <MomentCard moment={moments[0]} />
      <HowItWorks />
      <Divider />
      <LandingCTA />
    </>
  );
}
