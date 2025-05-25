'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface Sparkle {
  id: number;
  x: number;
  y: number;
  delay: number;
  scale: number;
}

export function MouseFollower() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let sparkleId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement;
      const isInteractive = target.closest(
        'button, a, input, textarea, [role="button"]'
      );
      setIsHovering(!!isInteractive);

      // Create sparkles occasionally
      if (Math.random() > 0.85) {
        const newSparkle: Sparkle = {
          id: sparkleId++,
          x: e.clientX + (Math.random() - 0.5) * 40,
          y: e.clientY + (Math.random() - 0.5) * 40,
          delay: Math.random() * 0.5,
          scale: 0.5 + Math.random() * 0.5,
        };

        setSparkles((prev) => [...prev.slice(-8), newSparkle]);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Clean up old sparkles
  useEffect(() => {
    const cleanup = setTimeout(() => {
      setSparkles((prev) => prev.slice(-5));
    }, 2000);
    return () => clearTimeout(cleanup);
  }, [sparkles]);

  return (
    <>
      {/* Main cursor - romantic heart with gradient */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-100 mix-blend-screen"
        animate={{
          x: mousePosition.x - 12,
          y: mousePosition.y - 12,
          opacity: isVisible ? 1 : 0,
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 25,
          stiffness: 400,
          mass: 0.3,
          opacity: { duration: 0.2 },
        }}
      >
        <div className="relative h-6 w-6">
          {/* Heart shape with gradient */}
          <motion.div
            className="absolute inset-0"
            animate={{
              rotate: isHovering ? [0, -10, 10, 0] : 0,
              scale: isHovering ? [1, 1.1, 1] : 1,
            }}
            transition={{
              rotate: { duration: 0.6, repeat: isHovering ? Infinity : 0 },
              scale: { duration: 0.3 },
            }}
          >
            <svg
              viewBox="0 0 24 24"
              className="h-full w-full drop-shadow-lg"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="mouseFollowerHeartGradient"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#ff6b9d" />
                  <stop offset="50%" stopColor="#ff8fab" />
                  <stop offset="100%" stopColor="#ffa8cc" />
                </linearGradient>
                <filter id="mouseFollowerGlow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                fill="url(#mouseFollowerHeartGradient)"
                filter="url(#mouseFollowerGlow)"
              />
            </svg>
          </motion.div>

          {/* Pulsing ring for hover state */}
          <AnimatePresence>
            {isHovering && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-pink-300"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{
                  scale: [0.8, 1.4, 0.8],
                  opacity: [0.8, 0.2, 0],
                }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              />
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Trailing glow effect */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-90"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          opacity: isVisible ? 0.3 : 0,
        }}
        transition={{
          type: 'spring',
          damping: 30,
          stiffness: 200,
          mass: 0.8,
        }}
      >
        <div className="h-10 w-10 rounded-full bg-gradient-to-r from-pink-400 via-rose-300 to-pink-200 blur-md" />
      </motion.div>

      {/* Sparkle effects */}
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            className="pointer-events-none fixed top-0 left-0 z-90"
            initial={{
              x: sparkle.x - 4,
              y: sparkle.y - 4,
              opacity: 0,
              scale: 0,
              rotate: 0,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, sparkle.scale, 0],
              rotate: [0, 180, 360],
              y: sparkle.y - 20,
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              duration: 1.5,
              delay: sparkle.delay,
              ease: 'easeOut',
            }}
          >
            <svg
              width="8"
              height="8"
              viewBox="0 0 24 24"
              className="text-pink-300"
              fill="currentColor"
            >
              <path d="M12 0l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-3.01L12 0z" />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Subtle dot in center for precision */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-100"
        animate={{
          x: mousePosition.x - 1,
          y: mousePosition.y - 1,
          opacity: isVisible ? 0.8 : 0,
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 500 }}
      >
        <div className="h-0.5 w-0.5 rounded-full bg-white shadow-sm" />
      </motion.div>
    </>
  );
}
