'use client';
import React from 'react';

import { useCharAnimation } from '@/hooks/useCharAnimation';

export default function LoveHeading() {
  const { root } = useCharAnimation();

  return (
    <div ref={root} className='text-center'>
      <h1 className='text-3xl sm:text-4xl md:text-5xl mb-4 sm:mb-6 leading-normal font-bold font-primary text-color-primary'>
        Time in{' '}
        <strong className='inline-flex title-strong'>
          <span className='char inline-block'>{'L'}</span>
          {'ove'.split('').map((char, index) => (
            <span key={index + 7} className='char inline-block'>
              {char}
            </span>
          ))}
        </strong>
      </h1>
      <p className='text-lg sm:text-xl mb-6 sm:mb-8 text-gray-500 italic px-2'>
        &quot;Every moment with you is a blessing&quot;
      </p>
    </div>
  );
}
