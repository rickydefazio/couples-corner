import React from 'react';

import { useCharAnimation } from '@/hooks/useCharAnimation';

export default function TimeHeading() {
  const { root } = useCharAnimation();

  return (
    <section ref={root} className="text-center">
      <h1 className="font-primary text-primary mb-2 text-5xl leading-normal font-medium sm:text-6xl lg:text-7xl">
        Time in{' '}
        <span className="inline-flex">
          {'Love'.split('').map((char, index) => (
            <span key={index} className="char inline-block">
              {char}
            </span>
          ))}
        </span>
      </h1>
      <p className="mb-6 px-2 text-lg text-gray-500 italic sm:mb-8 sm:text-xl">
        &quot;Every moment together is worth celebrating&quot;
      </p>
    </section>
  );
}
