'use client';

import FAQ from '@/components/FAQ';
import FeatureGrid from '@/components/landing/FeatureGrid';
import Hero from '@/components/landing/Hero';
import LandingCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';
import PageContainer from '@/components/layout/PageContainer';
import TestimonialGrid from '@/components/TestimonialGrid';
import { testimonials } from '@/lib/data/testimonials';
import { type MomentType } from '@/lib/data/types';
import { StarIcon } from 'lucide-react';
import { motion } from 'motion/react';

const averageRating =
  testimonials.reduce((sum, review) => sum + review.rating, 0) /
  testimonials.length;

export default function Landing({
  featuredMoment,
}: {
  featuredMoment: MomentType;
}) {
  return (
    <PageContainer className="py-20">
      <Hero featuredMoment={featuredMoment} />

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
                Strengthen your relationship by making a habit of trying
                something new together.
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
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-6 text-center text-3xl font-semibold text-slate-700 drop-shadow-md text-shadow-md sm:mb-8 sm:text-4xl md:text-5xl"
          >
            What <span className="text-primary">Couples</span> Say
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-xl text-center text-slate-600 sm:text-lg"
          >
            <p>
              These reviews come from friends of Ricky DeFazio, the creator of
              Couples Corner.
            </p>
            <p className="mt-3 flex items-center justify-center gap-2">
              <StarIcon
                aria-hidden="true"
                fill="currentColor"
                className="text-primary h-5 w-5"
              />
              {averageRating.toFixed(2)}/5 from {testimonials.length} ratings
            </p>
          </motion.div>
        </div>

        <TestimonialGrid />
      </section>

      <Divider />

      <LandingCTA />

      <FAQ />
    </PageContainer>
  );
}
