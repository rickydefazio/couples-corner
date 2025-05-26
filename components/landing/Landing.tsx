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
                Curated experiences to strength your relationship and create a
                habit of building in novelty.
              </p>
            </motion.div>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <Zap className="h-10 w-10 text-cyan-500" />,
                title: 'Monthly Moments',
                subtitle: 'Fresh ideas, delivered automatically',
                description:
                  'Get a curated date idea every month that sparks excitement and eliminates decision fatigue.',
                badge: 'Free Forever',
              },
              {
                icon: <Clock className="h-10 w-10 text-green-500" />,
                title: 'Relationship Tracking',
                subtitle: 'Celebrate every day together',
                description:
                  'Watch your love story unfold with a beautiful counter that celebrates your journey and upcoming milestones.',
                badge: 'Free Forever',
              },
              {
                icon: <MapPlus className="h-10 w-10 text-yellow-500" />,
                title: 'Core Collection',
                subtitle: '45 curated experiences to unlock',
                description:
                  'Skip the planning with our carefully crafted collection of proven date ideas. One purchase, yours forever.',
                badge: 'One-Time Purchase',
              },
              {
                icon: <Trophy className="h-10 w-10 text-purple-500" />,
                title: 'Progress Tracking',
                subtitle: 'Build momentum together',
                description:
                  'Track completed Moments and build streaks that make investing in your relationship feel rewarding.',
                badge: null,
              },
              {
                icon: <Smartphone className="h-10 w-10 text-blue-500" />,
                title: 'Always With You',
                subtitle: 'Date inspiration in your pocket',
                description:
                  'Access your purchased collections anytime, anywhere. Perfect for those "we have 2 hours free" moments.',
                badge: null,
              },
              {
                icon: <Calendar className="h-10 w-10 text-red-500" />,
                title: 'Smart Reminders',
                subtitle: 'Never miss an opportunity to connect',
                description:
                  'Gentle nudges to prioritize your relationship with anniversary alerts and celebration ideas.',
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
                <div className="h-full rounded-xl">
                  <div className="hover:border-primary/50 h-full rounded-xl border border-slate-800/50 bg-gradient-to-b from-slate-800 to-slate-900 p-6 backdrop-blur-sm transition-colors">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="inline-block rounded-lg bg-gray-800/30 p-3">
                        {feature.icon}
                      </div>
                      {feature.badge && (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            feature.badge === 'Coming Soon'
                              ? 'border border-orange-500/30 bg-orange-500/20 text-orange-400'
                              : feature.badge === 'Free Forever'
                                ? 'border border-green-500/30 bg-green-500/20 text-green-400'
                                : feature.badge === 'Premium'
                                  ? 'border border-blue-500/30 bg-blue-500/20 text-blue-400'
                                  : 'border border-gray-500/30 bg-gray-500/20 text-gray-400'
                          }`}
                        >
                          {feature.badge}
                        </span>
                      )}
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
