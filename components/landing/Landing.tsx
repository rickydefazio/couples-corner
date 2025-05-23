'use client';

import Hero from '@/components/landing/Hero';
import LandingCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';
import MomentCard from '@/components/moments/MomentCard';

import PricingTierCards from '@/components/pricing/PricingTierCards';
import TestimonialGrid from '@/components/TestimonialGrid';
import { moments } from '@/data/moments';
import { StarIcon, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { useRef } from 'react';
export default function Landing() {
  const momentCardRef = useRef<HTMLDivElement>(null);

  const scrollToMoment = () => {
    if (momentCardRef.current) {
      momentCardRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  };
  return (
    <>
      <Hero scrollToMoment={scrollToMoment} />

      <Divider />

      <div ref={momentCardRef}>
        {/* Urgency Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="flex animate-pulse items-center justify-center"
        >
          <div className="mb-6 flex w-fit items-center justify-center rounded-full bg-rose-100 px-3 py-2 font-semibold text-rose-700 transition-all duration-300 hover:scale-105 sm:mb-8 sm:px-4">
            <span className="flex items-center justify-center">
              <Zap className="mr-2 h-4 w-4" fill="currentColor" />
            </span>
            <span className="text-sm sm:text-base">{`8 Days Remaining`}</span>
          </div>
        </motion.div>

        <MomentCard moment={moments[0]} />
      </div>

      <Divider />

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

      <Divider />

      <div className="pb-12">
        <h2 className="mb-4 text-center text-2xl font-semibold text-slate-700 text-shadow-md sm:text-3xl md:text-4xl">
          Simple Pricing
        </h2>
        <p className="mb-4 text-center text-slate-500">
          Start free, upgrade when you're ready for more
        </p>
        <PricingTierCards />
      </div>

      <LandingCTA />
    </>
  );
}
