'use client';

import Hero from '@/components/landing/Hero';
import LandingCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';

import PricingTierCards from '@/components/pricing/PricingTierCards';
import TestimonialGrid from '@/components/TestimonialGrid';
import { StarIcon } from 'lucide-react';

export default function Landing() {
  return (
    <>
      <Hero />

      <Divider />

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <h2 className="mb-6 text-center text-2xl font-semibold text-slate-700 text-shadow-md sm:mb-8 sm:text-3xl md:text-4xl">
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
        </div>

        <TestimonialGrid />
      </section>

      <Divider />

      {/* Pricing Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <h2 className="mb-4 text-center text-2xl font-semibold text-slate-700 text-shadow-md sm:mb-6 sm:text-3xl md:text-4xl">
            Simple Pricing
          </h2>
          <p className="text-center text-slate-500 sm:text-lg">
            Start free, upgrade when you're ready for more
          </p>
        </div>

        <PricingTierCards />
      </section>

      <Divider />

      <LandingCTA />
    </>
  );
}
