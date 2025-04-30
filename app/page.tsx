import { Award, Clock, Trophy } from 'lucide-react';
import Link from 'next/link';

import Hero from '@/components/home/Hero';
import Divider from '@/components/layout/Divider';
import PricingContainer from '@/components/pricing/PricingContainer';
import TestimonialCarousel from '@/components/TestimonialCarousel';

export default function Home() {
  return (
    <>
      <Hero />

      <Divider />

      {/* TODO: Create a DEMO GIF for the various features */}

      {/* Value Proposition Section */}
      <section id="value-proposition" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="font-primary text-primary mb-12 text-center text-3xl md:text-4xl">
            Keep Your Love Story Alive
          </h2>

          <p className="mb-8 text-center text-gray-600">
            Our thoughtfully designed features help you document, celebrate, and
            strengthen your relationship.
          </p>

          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div className="flex flex-col items-center rounded-xl bg-white p-8 shadow-md">
              <h3 className="mb-4 text-center text-2xl font-bold">
                For New Couples
              </h3>
              <p className="mb-4 text-center text-gray-600">
                Start your journey right and build lasting memories from the
                very beginning. Document your firsts and celebrate every new
                milestone together.
              </p>
            </div>

            <div className="flex flex-col items-center rounded-xl bg-white p-8 shadow-md">
              <h3 className="mb-4 text-center text-2xl font-bold">
                For Established Couples
              </h3>
              <p className="mb-4 text-center text-gray-600">
                Reignite your connection and rediscover the joy in your
                relationship. Reflect on your journey and create new adventures
                together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-16">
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

      <Divider />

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
      <PricingContainer />

      <Divider />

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

          <Link
            className="bg-primary hover:bg-primary-dark w-full rounded-full px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
            aria-label="Start your journey"
            href="/pricing"
          >
            Start Your Journey
          </Link>
        </div>
      </section>
    </>
  );
}
