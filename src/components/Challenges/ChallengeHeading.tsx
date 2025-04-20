'use client';

import { useCharAnimation } from '@/hooks/useCharAnimation';

export default function ChallengeHeading() {
  const daysUntilNextChallenge = 10; // TODO: Get this from the database

  const { root } = useCharAnimation();

  return (
    <section className="mb-6 overflow-hidden p-4 text-center">
      <h1 className="font-primary text-primary mb-4 text-4xl leading-tight sm:text-5xl md:text-6xl">
        Couple&apos;s{' '}
        <span ref={root} className="inline-flex">
          {'Challenges'.split('').map((char, index) => (
            <span key={index} className="char inline-block">
              {char}
            </span>
          ))}
        </span>
      </h1>
      <p className="mx-auto my-10 max-w-2xl text-lg text-gray-500 italic md:text-xl">
        Spice up your relationship with a monthly challenge!
      </p>

      <section className="to-primary/10 mx-auto max-w-3xl rounded-xl bg-gradient-to-br from-white p-6 text-center shadow-md">
        <p className="mb-4 text-gray-700">
          Each month, select <strong>one</strong> challenge that you&apos;d like
          to experience with your significant other. These experiences are
          designed to bring you closer together.
        </p>
        <p className="text-primary-dark mb-4 animate-pulse font-bold">
          Which challenge will you choose?
        </p>

        <div className="bg-primary/10 mx-auto flex max-w-md items-center justify-center rounded-full p-4">
          <p className="text-sm font-bold text-gray-700">
            Your next challenge selection is available in:{' '}
            <span className="text-primary font-bold">
              {daysUntilNextChallenge} days
            </span>
          </p>
        </div>
      </section>
    </section>
  );
}
