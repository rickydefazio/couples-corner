'use client';
import React from 'react';

import { useCharAnimation } from '@/hooks/useCharAnimation';

export default function LoveHeading() {
  const { root } = useCharAnimation();

  return (
    <div ref={root} className="text-center">
      <h1 className="font-primary text-primary mb-2 text-4xl leading-normal font-bold sm:text-5xl md:text-6xl lg:text-7xl">
        Time in{' '}
        <strong className="title-strong inline-flex">
          <span className="char inline-block">{'L'}</span>
          {'ove'.split('').map((char, index) => (
            <span key={index + 7} className="char inline-block">
              {char}
            </span>
          ))}
        </strong>
      </h1>
      <p className="mb-6 px-2 text-lg text-gray-500 italic sm:mb-8 sm:text-xl">
        &quot;Every moment with you is a blessing&quot;
      </p>
    </div>
  );
}
