'use client';

import { motion, Variants } from 'motion/react';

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

  const animations: Record<string, Variants> = {
    fadeUp: {
      hidden: { opacity: 0, y: 20 },
      visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
          delay: i * 0.05,
          duration: 0.4,
          ease: [0.2, 0.65, 0.3, 0.9],
        },
      }),
    },
    slideIn: {
      hidden: { opacity: 0, x: -20 },
      visible: (i: number) => ({
        opacity: 1,
        x: 0,
        transition: {
          delay: i * 0.03,
          duration: 0.3,
          ease: [0.2, 0.65, 0.3, 0.9],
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
          delay: i * 0.05,
          duration: 0.5,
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
          delay: i * 0.05,
          duration: 0.5,
          ease: 'easeInOut',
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
          delay: i * 0.08,
          duration: 0.5,
          times: [0, 1],
          ease: 'easeOut',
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
          delay: 0.3 + i * 0.05,
          duration: 0.2,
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
