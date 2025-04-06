'use client';
import React, { useEffect } from 'react';
import { animate } from 'animejs';

export default function CountdownHeader() {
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
    <>
      <h1
        className='text-5xl mb-6 leading-normal font-bold'
        style={{
          fontFamily: 'Pacifico, cursive',
          color: '#e74c3c',
          textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
        }}
      >
        Countdown to{' '}
        <strong className='inline-flex title-strong'>
          <span className='char inline-block'>{'F'}</span>
          {'reedom'.split('').map((char, index) => (
            <span key={index + 7} className='char inline-block'>
              {char}
            </span>
          ))}
        </strong>
      </h1>
      <p className='text-xl mb-8 text-gray-500 italic'>
        &quot;50 more years...&quot; -Her
      </p>
    </>
  );
}
