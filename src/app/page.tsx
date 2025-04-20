'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

import { useConfettiEffect } from '@/hooks/useConfettiEffect';
import { useCharAnimation } from '@/hooks/useCharAnimation';
import TestimonialCarousel from '@/components/TestimonialCarousel';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';

export default function Home() {
  const { root } = useCharAnimation();
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);

  useConfettiEffect(buttonRef, isTriggered);

  return (
    <main className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full overflow-hidden py-16 text-center">
        <h1 className="font-primary text-primary mb-4 text-4xl leading-tight sm:text-5xl md:text-6xl">
          Cherish Every{' '}
          <span ref={root} className="inline-flex">
            {'Moment'.split('').map((char, index) => (
              <span key={index} className="char inline-block">
                {char}
              </span>
            ))}
          </span>{' '}
          Together
        </h1>
        <p className="mx-auto my-10 max-w-2xl text-lg text-gray-500 md:text-xl">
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
            className="border-primary text-primary hover:bg-primary/10 mx-auto w-full max-w-xs rounded-full border-2 px-8 py-3 font-bold transition-all hover:-translate-y-1 sm:mx-0"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* App Preview Section */}
      <section className="w-full py-16">
        <section className="container mx-auto px-4">
          <div className="flex flex-col items-center md:flex-row md:items-start md:gap-8">
            <div className="mb-8 flex-1 md:mb-0">
              {/* TODO: add app preview */}
            </div>

            <div className="flex-1 text-center md:text-left">
              <h2 className="font-primary text-primary mb-6 text-3xl md:text-4xl">
                Your Relationship, Beautifully Tracked
              </h2>
              <div className="space-y-6">
                <div className="flex flex-col items-center md:flex-row md:items-start">
                  <div className="mb-3 rounded-full bg-red-100 p-3 text-red-500 md:mr-4 md:mb-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">
                      Anniversary Tracker
                    </h3>
                    <p className="text-gray-600">
                      Never miss another special date with personalized
                      reminders and milestone celebrations.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center md:flex-row md:items-start">
                  <div className="mb-3 rounded-full bg-red-100 p-3 text-red-500 md:mr-4 md:mb-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">
                      Love Challenges
                    </h3>
                    <p className="text-gray-600">
                      Keep your relationship fresh and exciting with weekly
                      challenges designed to strengthen your bond.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center md:flex-row md:items-start">
                  <div className="mb-3 rounded-full bg-red-100 p-3 text-red-500 md:mr-4 md:mb-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">
                      Memory Journal
                    </h3>
                    <p className="text-gray-600">
                      Capture and revisit your favorite moments together with
                      our digital memory journal.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </section>

      {/* Features Section */}
      <section id="features" className="w-full py-16">
        <section className="container mx-auto px-4">
          <h2 className="font-primary text-primary mb-16 text-center text-3xl md:text-4xl">
            Features Couples Love
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature Card 1 */}
            <div className="rounded-2xl bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold">Date Night Ideas</h3>
              <p className="text-gray-600">
                Get personalized date night suggestions based on your interests
                and relationship stage.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="rounded-2xl bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold">
                Relationship Health
              </h3>
              <p className="text-gray-600">
                Track your relationship's health with check-ins and get tips for
                improvement.
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="rounded-2xl bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold">Shared Budgeting</h3>
              <p className="text-gray-600">
                Manage your shared expenses and plan for your financial future
                together.
              </p>
            </div>

            {/* Feature Card 4 */}
            <div className="rounded-2xl bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold">Special Moments</h3>
              <p className="text-gray-600">
                Capture and commemorate your relationship's special moments in a
                beautiful timeline.
              </p>
            </div>

            {/* Feature Card 5 */}
            <div className="rounded-2xl bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold">Habit Tracker</h3>
              <p className="text-gray-600">
                Build healthy relationship habits together with our habit
                tracking system.
              </p>
            </div>

            {/* Feature Card 6 */}
            <div className="rounded-2xl bg-white p-6 shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="mb-3 text-xl font-semibold">Relationship Goals</h3>
              <p className="text-gray-600">
                Set and achieve relationship goals together to grow as a couple.
              </p>
            </div>
          </div>
        </section>
      </section>

      {/* Activities Section */}
      <section className="w-full py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-primary text-primary mb-16 text-center text-3xl md:text-4xl">
            Fun Activities for Couples
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Activity Card 1 */}
            <div className="overflow-hidden rounded-xl bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-48 w-full">
                <Image
                  src="/picnic.png"
                  alt="Couple having a picnic"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Romantic Picnics</h3>
                <p className="text-gray-600">
                  Discover the perfect picnic spots and get curated picnic ideas
                  for every season.
                </p>
              </div>
            </div>

            {/* Activity Card 2 */}
            <div className="overflow-hidden rounded-xl bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-48 w-full bg-gray-200">
                <Image
                  src="/road-trip.png"
                  alt="Couple on a road trip"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Weekend Getaways</h3>
                <p className="text-gray-600">
                  Plan the perfect weekend escape with our curated travel guides
                  and recommendations.
                </p>
              </div>
            </div>

            {/* Activity Card 3 */}
            <div className="overflow-hidden rounded-xl bg-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
              <div className="relative h-48 w-full">
                <Image
                  src="/board-game.png"
                  alt="Couple playing board games"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-xl font-semibold">Game Nights</h3>
                <p className="text-gray-600">
                  Discover new and exciting games that will bring you closer
                  together.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-12">
        <div className="container mx-auto px-4">
          <h2 className="font-primary text-primary text-center text-3xl md:text-4xl">
            What Couples Say
          </h2>

          <TestimonialCarousel />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full">
        <div className="container mx-auto px-4">
          <FAQ />
        </div>
      </section>

      {/* CTA Section */}
      <CTA
        title="Ready to Start Your Love Story?"
        description="Join thousands of couples who are strengthening their relationships every day with Couples Corner."
        buttonText="Start Today"
      />
    </main>
  );
}
