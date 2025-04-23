'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useConfettiEffect } from '@/hooks/useConfettiEffect';

import { Clock, Trophy, Award } from 'lucide-react';

import Divider from '@/components/Layout/Divider';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import ChallengeCollection from '@/components/Challenges/ChallengeCollection';
import TimeBoxContainer from '@/components/TimeTracker/TimeBoxContainer';
import AnimatedText from '@/components/AnimatedText';

export default function Home() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);

  useConfettiEffect(buttonRef, isTriggered);

  // Date for the TimeTrackerCard example
  const exampleStartDate = '2022-04-15T00:00:00';

  return (
    <>
      {/* Hero Section */}
      <section className="overflow-hidden py-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Image
            src="/heart-logo.png"
            alt="Couples Corner Logo"
            width={100}
            height={100}
            className="mx-auto"
          />
        </motion.div>

        <h1 className="font-primary text-primary mb-4 text-5xl leading-tight sm:text-6xl md:text-7xl">
          <AnimatedText text="Couples Corner" />
        </h1>

        <h2 className="font-secondary text-primary mb-4 text-3xl leading-tight sm:text-4xl md:text-5xl">
          <AnimatedText
            text="Turning Moments Into Memories"
            animationVariant="typing"
          />
        </h2>
        <p className="mx-auto my-8 max-w-2xl text-lg text-gray-500 md:text-xl">
          Track your love journey, celebrate milestones, and strengthen your
          relationship with thoughtful challenges designed just for couples.
        </p>

        <div className="my-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            ref={buttonRef}
            onClick={() => setIsTriggered(true)}
            href="/pricing"
            className="bg-primary hover:bg-primary-dark mx-auto w-full max-w-xs cursor-pointer rounded-full px-8 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl active:scale-95 sm:mx-0"
          >
            Start Your Love Story
          </Link>
          <Link
            href="#features"
            className="border-primary text-primary hover:bg-primary/5 mx-auto w-full max-w-xs cursor-pointer rounded-full border px-8 py-3 font-bold shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl active:scale-95 sm:mx-0"
          >
            See How It Works
          </Link>
        </div>
      </section>

      <Divider />

      {/* TimeTracker Demo Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-primary text-primary mb-12 text-center text-3xl md:text-4xl">
            Watch Your Love Story Unfold
          </h2>
          <div className="mx-auto max-w-4xl">
            <div className="relative mb-14 overflow-hidden rounded-3xl bg-gradient-to-br from-white to-red-50 p-8 shadow-lg sm:mb-16 md:mb-18 md:p-12 lg:mb-20 xl:mb-22">
              <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-red-100/50"></div>
              <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-red-100/50"></div>

              <div className="relative p-2">
                <section className="text-center">
                  <h2 className="font-primary text-primary mb-2 text-5xl leading-normal font-medium sm:text-6xl lg:text-7xl">
                    Time in Love
                  </h2>
                  <p className="mb-6 px-2 text-lg text-gray-500 italic sm:mb-8 sm:text-xl">
                    &quot;Every moment together is worth celebrating&quot;
                  </p>
                </section>

                <TimeBoxContainer startDate={exampleStartDate} />

                <div className="mt-6 flex justify-center">
                  <button className="bg-primary hover:bg-primary-dark inline-flex h-10 cursor-pointer items-center justify-center rounded-md px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg active:scale-95">
                    Share Our Love Story
                  </button>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-6 text-center text-gray-600">
            Experience the joy of tracking every precious second together
          </p>
        </div>
      </section>

      <Divider />

      {/* Value Proposition Section */}
      <section id="value-proposition" className="bg-red-50/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-primary text-primary mb-12 text-center text-3xl md:text-4xl">
            Transform Your Relationship
          </h2>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div className="flex flex-col items-center rounded-xl bg-white p-8 shadow-md">
              <h3 className="mb-4 text-2xl font-bold">For New Couples</h3>
              <p className="mb-4 text-center text-gray-600">
                Start your journey right and build lasting memories from the
                very beginning. Document your firsts and celebrate every new
                milestone together.
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex items-center gap-2">
                  <span className="bg-primary flex h-6 w-6 items-center justify-center rounded-full text-white">
                    ✓
                  </span>
                  <span>Create stronger bonds early</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="bg-primary flex h-6 w-6 items-center justify-center rounded-full text-white">
                    ✓
                  </span>
                  <span>Establish healthy relationship rituals</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="bg-primary flex h-6 w-6 items-center justify-center rounded-full text-white">
                    ✓
                  </span>
                  <span>Build a foundation of mindfulness together</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-center rounded-xl bg-white p-8 shadow-md">
              <h3 className="mb-4 text-2xl font-bold">
                For Established Couples
              </h3>
              <p className="mb-4 text-center text-gray-600">
                Reignite your connection and rediscover the joy in your
                relationship. Reflect on your journey and create new adventures
                together.
              </p>
              <ul className="mt-4 space-y-3">
                <li className="flex items-center gap-2">
                  <span className="bg-primary flex h-6 w-6 items-center justify-center rounded-full text-white">
                    ✓
                  </span>
                  <span>Celebrate your relationship history</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="bg-primary flex h-6 w-6 items-center justify-center rounded-full text-white">
                    ✓
                  </span>
                  <span>Bring back the excitement and romance</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="bg-primary flex h-6 w-6 items-center justify-center rounded-full text-white">
                    ✓
                  </span>
                  <span>Grow together through shared experiences</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="mb-24 py-16">
        <h2 className="font-primary text-primary mb-12 text-center text-3xl md:text-4xl">
          Why Couples Love Us
        </h2>

        <div className="grid gap-8 px-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Feature 1 */}
          <div className="to-primary/5 flex flex-col rounded-xl bg-gradient-to-br from-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
              <Clock size={32} color="#e74c3c" />
            </div>
            <h3 className="mb-3 text-xl font-bold">Time Together Tracker</h3>
            <p className="text-gray-600">
              Watch as years, months, days, minutes, and even seconds of your
              love story unfold in real-time. Our beautiful timer lets you
              visualize your growing journey together.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="to-primary/5 flex flex-col rounded-xl bg-gradient-to-br from-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
              <Trophy size={32} color="#e74c3c" />
            </div>
            <h3 className="mb-3 text-xl font-bold">Relationship Milestones</h3>
            <p className="text-gray-600">
              Celebrate your journey with beautiful milestones that mark the
              special moments of your relationship. Unlock achievements as your
              love grows stronger.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="to-primary/5 flex flex-col rounded-xl bg-gradient-to-br from-white p-6 shadow-md transition-all hover:-translate-y-1 hover:shadow-lg">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
              <Award size={32} color="#e74c3c" />
            </div>
            <h3 className="mb-3 text-xl font-bold">Couple Challenges</h3>
            <p className="text-gray-600">
              Explore monthly challenges designed to strengthen your bond and
              create memorable experiences together. Each completed challenge
              unlocks special badges.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="bg-red-50/30 py-16">
        <div className="container mx-auto max-w-5xl px-4">
          <h2 className="font-primary text-primary mb-12 text-center text-3xl md:text-4xl">
            How It Works
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-primary mb-6 flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white">
                1
              </div>
              <h3 className="mb-4 text-xl font-bold">Enter Your Anniversary</h3>
              <p className="text-gray-600">
                Input the date you and your partner became official to start
                tracking your journey together.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-primary mb-6 flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white">
                2
              </div>
              <h3 className="mb-4 text-xl font-bold">Track Your Journey</h3>
              <p className="text-gray-600">
                Watch as your relationship timer counts every second of your
                love story and unlock milestone achievements.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-primary mb-6 flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white">
                3
              </div>
              <h3 className="mb-4 text-xl font-bold">Complete Challenges</h3>
              <p className="text-gray-600">
                Take on monthly relationship challenges designed to create
                cherished memories and strengthen your bond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Preview Section */}
      <section id="challenge-preview" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-primary text-primary mb-2 text-center text-3xl md:text-4xl">
            Experience Our Couple Challenges
          </h2>
          <p className="mx-auto mb-12 max-w-2xl text-center text-gray-500">
            Preview a selection of our relationship-building activities designed
            to bring you closer
          </p>

          <div className="mx-auto max-w-6xl">
            <ChallengeCollection />
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/challenges"
              className="border-primary text-primary hover:bg-primary/5 inline-block rounded-full border px-8 py-3 font-bold shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl active:scale-95"
            >
              Explore All Challenges
            </Link>
          </div>
        </div>
      </section>

      <Divider />

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-primary text-primary mb-12 text-center text-3xl md:text-4xl">
            What Couples Say
          </h2>

          <div className="mx-auto max-w-5xl">
            <TestimonialCarousel />
          </div>
        </div>
      </section>

      <Divider />

      {/* Pricing Preview Section */}
      <section id="pricing-preview" className="bg-red-50/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-primary text-primary mb-8 text-center text-3xl md:text-4xl">
            Simple Pricing, Priceless Memories
          </h2>

          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            {/* Free Tier */}
            <div className="flex flex-col rounded-xl bg-white p-8 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <h3 className="mb-2 text-center text-2xl font-bold">Basic</h3>
              <p className="mb-6 text-center text-gray-500">
                Perfect for starting your journey
              </p>
              <div className="mb-6 text-center">
                <span className="text-4xl font-bold">Free</span>
                <span className="text-gray-500"> forever</span>
              </div>

              <ul className="mb-8 space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Digital Relationship Footprint</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Time in Love Tracker</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Milestones with Highlight Journal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>1 Monthly Couple Challenge</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Ad-Supported Experience</span>
                </li>
              </ul>

              <Link
                href="/pricing"
                className="text-primary border-primary hover:bg-primary/5 mt-auto rounded-full border px-6 py-3 text-center font-bold transition-all hover:-translate-y-1"
              >
                Get Started Free
              </Link>
            </div>

            {/* Premium Tier */}
            <div className="relative flex flex-col rounded-xl bg-white p-8 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="bg-primary absolute -top-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-sm font-bold text-white">
                MOST POPULAR
              </div>

              <h3 className="mb-2 text-center text-2xl font-bold">Premium</h3>
              <p className="mb-6 text-center text-gray-500">
                For couples who want it all
              </p>
              <div className="mb-6 text-center">
                <span className="text-4xl font-bold">$4.99</span>
                <span className="text-gray-500"> /month</span>
              </div>

              <ul className="mb-8 space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Everything in Basic</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Milestones with Photo Highlights</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>3 Monthly Couple Challenges</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Daily Relationship Insights</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">✓</span>
                  <span>Ad-Free Experience</span>
                </li>
              </ul>

              <Link
                href="/pricing"
                className="bg-primary hover:bg-primary-dark mt-auto rounded-full px-6 py-3 text-center font-bold text-white transition-all hover:-translate-y-1"
              >
                Upgrade to Premium
              </Link>
            </div>
          </div>

          <p className="mt-8 text-center text-gray-500">
            All plans come with a 14-day satisfaction guarantee
          </p>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16">
        <div className="container mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-primary text-primary mb-6 text-3xl md:text-4xl">
            Ready to Start Your Love Story?
          </h2>
          <p className="mb-8 text-gray-600">
            Join thousands of couples who are strengthening their relationships
            every day with Couples Corner.
          </p>

          <div className="rounded-xl bg-white p-8 shadow-lg">
            <div className="mb-6">
              <label className="mb-2 block text-left text-gray-700">
                When did your relationship begin?
              </label>
              <input
                type="date"
                className="w-full rounded-md border border-gray-300 p-3"
                placeholder="MM/DD/YYYY"
                aria-label="Anniversary date"
              />
            </div>

            <button
              className="bg-primary hover:bg-primary-dark w-full rounded-full px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
              aria-label="Start your journey"
            >
              Start Your Journey
            </button>

            <p className="mt-4 text-sm text-gray-500">
              No credit card required to start. Begin your journey today!
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
