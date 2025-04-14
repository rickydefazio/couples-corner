'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';

import { useConfettiEffect } from '@/hooks/useConfettiEffect';
import { useCharAnimation } from '@/hooks/useCharAnimation';

export default function Home() {
  const { root } = useCharAnimation();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);

  useConfettiEffect(buttonRef, isTriggered);

  return (
    <>
      <section className="overflow-hidden py-16 text-center">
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
          <button
            ref={buttonRef}
            onClick={() => setIsTriggered(true)}
            className="bg-primary hover:bg-primary-dark mx-auto w-full max-w-xs cursor-pointer rounded-full px-8 py-3 font-bold text-white shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl active:scale-95 sm:mx-0"
          >
            Start Your Love Story
          </button>
          <Link
            href="/pricing"
            className="border-primary text-primary hover:bg-neutral/75 mx-auto w-full max-w-xs rounded-full border-2 px-8 py-3 font-bold shadow-md transition-all hover:-translate-y-1 hover:shadow-lg active:scale-95 sm:mx-0"
          >
            View Plans
          </Link>
        </div>
      </section>
    </>
  );
}
