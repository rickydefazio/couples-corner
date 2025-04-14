import React from 'react';
import { useCharAnimation } from '@/hooks/useCharAnimation';

export default function PricingHeading() {
  const { root } = useCharAnimation();

  return (
    <div ref={root} className="text-center">
      <h1 className="font-primary text-primary mb-6 text-5xl leading-normal font-medium md:text-6xl">
        Choose Your{' '}
        <span className="inline-flex">
          {'Love'.split('').map((char, index) => (
            <span key={index} className="char inline-block">
              {char}
            </span>
          ))}
        </span>{' '}
        Plan
      </h1>
      <p className="mb-8 text-xl text-gray-500 italic">
        &quot;Invest in your relationship journey&quot;
      </p>
    </div>
  );
}
