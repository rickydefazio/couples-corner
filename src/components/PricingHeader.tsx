'use client';
import React, { useEffect } from 'react';
import { animate } from 'animejs';

export default function PricingHeader() {
  useEffect(() => {
    animate('.char', {
      y: [
        { to: '-2.75rem', ease: 'outExpo', duration: 600 },
        { to: 0, ease: 'outBounce', duration: 800, delay: 100 }
      ],
      rotate: {
        from: '-1turn',
        delay: 0
      },
      delay: (_, i) => i * 50,
      ease: 'inOutCirc',
      loopDelay: 1000,
      loop: true
    });
  }, []);

  return (
    <div className='text-center'>
      <h1 className='text-5xl mb-6 leading-normal font-bold'>
        Choose Your{' '}
        <strong className='inline-flex title-strong'>
          <span className='char inline-block'>{'L'}</span>
          {'ove'.split('').map((char, index) => (
            <span key={index + 7} className='char inline-block'>
              {char}
            </span>
          ))}
        </strong>{' '}
        Plan
      </h1>
      <p className='text-xl mb-8 text-gray-500 italic'>
        &quot;Invest in your relationship journey&quot;
      </p>
    </div>
  );
}
