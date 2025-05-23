'use client';

import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import LandingCTA from '@/components/landing/LandingCTA';
import MomentCard from '@/components/moments/MomentCard';

import PricingTierCards from '@/components/pricing/PricingTierCards';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import { moments } from '@/data/moments';
import { StarIcon } from 'lucide-react';
export default function Landing() {
  return (
    <>
      <Hero />

      <MomentCard moment={moments[0]} />
      <div className="pb-12">
        <h2 className="text-center text-2xl font-semibold text-slate-700 text-shadow-md sm:text-3xl md:text-4xl">
          Couples Are Loving It
        </h2>
        {/* TODO: Add a rating of 4.9/5 Stars */}
        <div className="flex items-center justify-center gap-1 text-sm">
          <div className="flex">
            <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
            <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
            <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
            <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
            <StarIcon fill="currentColor" className="text-primary h-4 w-4" />
          </div>
          <p className="text-slate-500">4.9/5 from early users</p>
        </div>
        <TestimonialCarousel />
      </div>
      <HowItWorks />
      <PricingTierCards />

      <LandingCTA />
    </>
  );
}
