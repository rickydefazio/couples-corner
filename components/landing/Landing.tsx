'use client';

import FeatureGrid from '@/components/landing/FeatureGrid';
import Hero from '@/components/landing/Hero';
import LandingCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';

import PricingTierCards from '@/components/PricingTierCards';
import TestimonialGrid from '@/components/TestimonialGrid';
import { StarIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function Landing() {
  return (
    <>
      <Hero />

      <Divider />

      {/* Features Section */}
      <section className="relative overflow-hidden py-24">
        <div className="relative z-10 container mx-auto px-4">
          <div className="mb-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="mb-8 text-center text-3xl font-semibold text-slate-700 drop-shadow-md text-shadow-md sm:text-4xl md:text-5xl">
                From{' '}
                <span className="text-slate-500/60 line-through">Routine</span>{' '}
                to <span className="text-primary underline">Romance</span>
              </h2>
              <p className="mx-auto max-w-2xl text-slate-500 sm:text-lg">
                Curated experiences to strength your relationship and create a
                habit of building in novelty.
              </p>
            </motion.div>
          </div>

          <FeatureGrid />
        </div>
      </section>

      <Divider />

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 md:py-20">
        <div className="mb-8 sm:mb-12 md:mb-16">
          <h2 className="mb-6 text-center text-3xl font-semibold text-slate-700 drop-shadow-md text-shadow-md sm:mb-8 sm:text-4xl md:text-5xl">
            Couples Are <span className="text-primary">Loving </span>It
          </h2>

          <div className="flex items-center justify-center gap-1 sm:text-lg">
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
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-4 text-center text-3xl font-semibold text-slate-700 drop-shadow-md text-shadow-md sm:mb-6 sm:text-4xl md:text-5xl"
          >
            <span className="text-primary">Simple</span> Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center text-slate-500 sm:text-lg"
          >
            Start free, upgrade when you're ready for more
          </motion.p>
        </div>

        <PricingTierCards />
      </section>

      <LandingCTA />
    </>
  );
}
