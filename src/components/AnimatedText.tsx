'use client';

import { motion } from 'framer-motion';
import React from 'react';

import { DURATION, STAGGER, EASE } from '@/utils/animation';

interface AnimatedTextProps {
  text: string;
  animationVariant?:
    | 'fadeUp'
    | 'slideIn'
    | 'bounce'
    | 'wave'
    | 'popScale'
    | 'typing';
}

export default function AnimatedText({
  text,
  animationVariant = 'popScale',
}: AnimatedTextProps) {
  const words = text.split(' ');

  // Track overall letter index for consistent animation timing
  let letterCounter = 0;

  const animations = {
    fadeUp: {
      hidden: { opacity: 0, y: 20 },
      visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
          delay: i * STAGGER.MEDIUM,
          duration: DURATION.DEFAULT,
          ease: EASE.DEFAULT,
        },
      }),
    },
    slideIn: {
      hidden: { opacity: 0, x: -20 },
      visible: (i: number) => ({
        opacity: 1,
        x: 0,
        transition: {
          delay: i * STAGGER.FAST,
          duration: DURATION.MEDIUM,
          ease: EASE.DEFAULT,
        },
      }),
    },
    bounce: {
      hidden: { opacity: 0, y: -50, rotate: -10 },
      visible: (i: number) => ({
        opacity: 1,
        y: 0,
        rotate: 0,
        transition: {
          delay: i * STAGGER.MEDIUM,
          duration: DURATION.SLOW,
          type: 'spring',
          stiffness: 150,
          damping: 10,
        },
      }),
    },
    wave: {
      hidden: { opacity: 0, y: 0 },
      visible: (i: number) => ({
        opacity: 1,
        y: [0, -15, 0],
        transition: {
          delay: i * STAGGER.MEDIUM,
          duration: DURATION.SLOW,
          ease: EASE.IN_OUT,
          times: [0, 0.6, 1],
        },
      }),
    },
    popScale: {
      hidden: { opacity: 0, scale: 0.5, rotate: 0 },
      visible: (i: number) => ({
        opacity: 1,
        scale: [0.5, 1.2, 1],
        rotate: [0, -5, 5, 0],
        transition: {
          delay: i * STAGGER.SLOW,
          duration: DURATION.SLOW,
          times: [0, 1],
          ease: EASE.OUT,
          // Optimize performance for complex animations
          willChange: 'auto',
        },
      }),
    },
    typing: {
      hidden: { opacity: 0 },
      visible: (i: number) => ({
        opacity: 1,
        transition: {
          delay: DURATION.SLOW + i * STAGGER.MEDIUM,
          duration: DURATION.FAST,
          ease: 'linear',
        },
      }),
    },
  };

  return (
    <motion.div
      initial="hidden"
      className="flex flex-wrap justify-center"
      animate="visible"
    >
      {words.map((word, wordIndex) => (
        <div key={wordIndex} className="mr-4 inline-block">
          {word.split('').map((letter, letterIndex) => {
            const index = letterCounter++;

            return (
              <motion.span
                key={`${wordIndex}-${letterIndex}`}
                custom={index}
                variants={animations[animationVariant]}
                className={`${animationVariant !== 'typing' && 'inline-block'}`}
              >
                {letter}
              </motion.span>
            );
          })}
        </div>
      ))}
    </motion.div>
  );
}
