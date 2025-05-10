'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { useRef, useState } from 'react';

import AnimatedText from '@/components/AnimatedText';
import Logo from '@/components/Logo';
import { useConfettiEffect } from '@/hooks/useConfettiEffect';

export default function Hero() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);

  useConfettiEffect(buttonRef, isTriggered);

  const handleScrollToHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();

    const element = document.getElementById('how-it-works');

    if (element) {
      const offsetPosition =
        element.getBoundingClientRect().top + window.scrollY - 80;

      window.scrollTo({ top: offsetPosition });
    }
  };

  return (
    <section className="sm:20 overflow-hidden py-20 text-center sm:py-22 md:py-24 lg:py-26">
      <div className="flex flex-col items-center pb-4 sm:pb-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: -20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.4 },
            },
          }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="pb-3 md:pb-4"
        >
          <Logo />
        </motion.div>

        <h1 className="font-primary text-primary text-5xl leading-tight text-shadow-md sm:text-6xl md:text-7xl">
          <AnimatedText text="Couples Corner" />
        </h1>
      </div>

      <h2 className="pb-4 text-3xl leading-tight text-slate-700 text-shadow-md sm:pb-6 sm:text-4xl lg:text-5xl">
        <AnimatedText
          text="Turning Moments Into Memories"
          animationVariant="typing"
        />
      </h2>
      <motion.p
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: {
            opacity: 1,
            y: 0,
            transition: {
              duration: 0.4,
            },
          },
        }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mx-auto max-w-2xl pb-8 text-lg text-slate-500 sm:pb-10 md:text-xl"
      >
        Track your love journey, celebrate milestones, and strengthen your
        relationship with thoughtful challenges designed just for couples.
      </motion.p>

      <div className="flex flex-col justify-center gap-4 sm:flex-row">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link
            ref={buttonRef}
            onClick={() => setIsTriggered(true)}
            href="/sign-up"
            className="bg-primary hover:bg-primary-dark focus:ring-primary mx-auto flex h-full w-full max-w-xs items-center justify-center rounded-full px-8 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl focus:ring-2 focus:ring-offset-2 focus:outline-none active:scale-95 sm:mx-0"
            aria-label="Get started and view pricing"
          >
            Get Started Now
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link
            href="#how-it-works"
            onClick={handleScrollToHowItWorks}
            className="border-primary text-primary hover:bg-primary/5 focus:ring-primary mx-auto flex w-full max-w-xs items-center justify-center rounded-full border px-8 py-3 font-bold shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl focus:ring-2 focus:ring-offset-2 focus:outline-none active:scale-95 sm:mx-0"
            aria-label="See how Couples Corner works"
          >
            See How It Works
          </Link>
        </motion.div>
      </div>

      {isTriggered && (
        <div className="sr-only" aria-live="polite">
          Celebration animation triggered
        </div>
      )}
    </section>
  );
}
