'use client';

import { useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const CountUp = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.8 });

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);

    let currentFrame = 0;

    const counter = setInterval(() => {
      currentFrame++;
      const progress = currentFrame / totalFrames;
      const currentCount = Math.round(easeOutQuad(progress) * value);

      if (currentFrame === totalFrames) {
        clearInterval(counter);
        setCount(value);
      } else {
        setCount(currentCount);
      }
    }, frameDuration);

    return () => clearInterval(counter);
  }, [value, isInView]);

  // Easing function for smoother animation
  const easeOutQuad = (t: number) => t * (2 - t);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

export default CountUp;
