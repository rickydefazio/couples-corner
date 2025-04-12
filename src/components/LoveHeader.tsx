'use client';
import React from 'react';

import { useCharAnimation } from '@/hooks/useCharAnimation';

export default function LoveHeader() {
  const { root } = useCharAnimation();

  return (
    <div ref={root} className='text-center'>
      <h1 className='text-5xl mb-6 leading-normal font-bold primary-font primary-color'>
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
      <p className='text-xl mb-8 text-gray-500 italic'>
        &quot;Every moment with you is a blessing&quot;
      </p>
    </div>
  );
}
