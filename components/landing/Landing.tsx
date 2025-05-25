'use client';

import Hero from '@/components/landing/Hero';
import LandingCTA from '@/components/landing/LandingCTA';
import Divider from '@/components/layout/Divider';

import PricingTierCards from '@/components/PricingTierCards';
import TestimonialGrid from '@/components/TestimonialGrid';
import {
  Calendar,
  Clock,
  MapPlus,
  Smartphone,
  StarIcon,
  Trophy,
  Zap,
} from 'lucide-react';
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
              <h2 className="mb-8 text-center text-3xl font-semibold text-slate-700 text-shadow-md sm:text-4xl md:text-5xl">
                From{' '}
                <span className="text-slate-500/60 line-through">Routine</span>{' '}
                to <span className="text-primary underline">Romance</span>
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-slate-400">
                Everything you need to strengthen your relationship and create
                lasting memories together.
              </p>
            </motion.div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <Zap className="text-primary h-10 w-10" />,
                title: 'Monthly Moments',
                subtitle: 'Fresh ideas, delivered automatically',
                description:
                  'Get a curated date idea every month that sparks excitement and eliminates decision fatigue.',
                badge: 'Free Forever',
              },
              {
                icon: <MapPlus className="text-primary h-10 w-10" />,
                title: 'Core Collection Access',
                subtitle: '45+ experiences at your fingertips',
                description:
                  'Instant access to our complete library of tested experiences, from cozy nights in to adventurous outings.',
                badge: 'Most Popular',
              },
              {
                icon: <Clock className="text-primary h-10 w-10" />,
                title: 'Relationship Duration Display',
                subtitle: 'Celebrate every day together',
                description:
                  'Watch your love story unfold with a beautiful counter that celebrates your journey and upcoming milestones.',
                badge: null,
              },
              {
                icon: <Trophy className="text-primary h-10 w-10" />,
                title: 'Progress Tracking',
                subtitle: 'Turn dating into an adventure',
                description:
                  'Track completed Moments, build streaks, and earn badges that make investing in your relationship feel rewarding.',
                badge: null,
              },
              {
                icon: <Smartphone className="text-primary h-10 w-10" />,
                title: 'Always With You',
                subtitle: 'Date inspiration in your pocket',
                description:
                  'Access your next great date idea anytime, anywhere. Perfect for those "we have 2 hours free" moments.',
                badge: null,
              },
              {
                icon: <Calendar className="text-primary h-10 w-10" />,
                title: 'Smart Reminders',
                subtitle: 'Never miss an opportunity to connect',
                description:
                  'Gentle nudges to prioritize your relationship with anniversary alerts, celebration ideas, and more.',
                badge: 'Coming Soon',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="h-full rounded-xl bg-gradient-to-b from-gray-900 to-gray-950">
                  <div className="hover:border-primary/50 h-full rounded-xl border border-gray-800/50 bg-gradient-to-b from-gray-900 to-gray-950 p-6 backdrop-blur-sm transition-colors">
                    <div className="mb-4 inline-block rounded-lg bg-gray-800/30 p-3">
                      {feature.icon}
                    </div>
                    <h3 className="text-primary mb-2 text-xl font-bold">
                      {feature.title}
                    </h3>
                    {feature.subtitle && (
                      <p className="mb-3 text-sm font-medium text-gray-300">
                        {feature.subtitle}
                      </p>
                    )}
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
