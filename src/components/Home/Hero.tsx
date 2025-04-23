'use client';

import AnimatedText from '@/components/AnimatedText';
import { useConfettiEffect } from '@/hooks/useConfettiEffect';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useState, useRef } from 'react';
import Link from 'next/link';

export default function Hero() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);

  useConfettiEffect(buttonRef, isTriggered);

  return (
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
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="mx-auto max-w-2xl py-8 text-lg text-gray-500 md:text-xl"
      >
        Track your love journey, celebrate milestones, and strengthen your
        relationship with thoughtful challenges designed just for couples.
      </motion.p>

      <div className="my-8 flex flex-col justify-center gap-4 sm:flex-row">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <Link
            ref={buttonRef}
            onClick={() => setIsTriggered(true)}
            href="/pricing"
            className="bg-primary hover:bg-primary-dark mx-auto w-full max-w-xs cursor-pointer rounded-full px-8 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl active:scale-95 sm:mx-0"
          >
            Start Your Love Story
          </Link>
        </motion.div>

        {/* Fade link in from the right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <Link
            href="#features"
            className="border-primary text-primary hover:bg-primary/5 mx-auto w-full max-w-xs cursor-pointer rounded-full border px-8 py-3 font-bold shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl active:scale-95 sm:mx-0"
          >
            See How It Works
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
