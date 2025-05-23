'use client';

import Hero from '@/components/landing/Hero';
import HowItWorks from '@/components/landing/HowItWorks';
import LandingCTA from '@/components/landing/LandingCTA';
import MomentCard from '@/components/moments/MomentCard';

import PricingTierCards from '@/components/pricing/PricingTierCards';
import TestimonialGrid from '@/components/TestimonialGrid';
import { moments } from '@/data/moments';
import { Calendar, StarIcon } from 'lucide-react';
export default function Landing() {
  return (
    <>
      <Hero />

      {/* Urgency Badge */}
      <div className="flex animate-pulse items-center justify-center">
        <div className="mb-6 flex w-fit items-center justify-center rounded-full bg-rose-100 px-3 py-2 text-center text-xs font-medium text-rose-700 sm:mb-8 sm:px-4 sm:text-sm">
          <Calendar className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
          {`8 days left this month`}
        </div>
      </div>

      <MomentCard moment={moments[0]} />
      <div className="pb-12">
        <h2 className="mb-4 text-center text-2xl font-semibold text-slate-700 text-shadow-md sm:text-3xl md:text-4xl">
          Couples Are <span className="text-primary">Loving </span>It
        </h2>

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
        <TestimonialGrid />
      </div>
      <HowItWorks />
      <PricingTierCards />

      <LandingCTA />
    </>
  );
}
