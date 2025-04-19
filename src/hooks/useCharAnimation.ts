'use client';

import { useEffect, useRef } from 'react';
import { animate, createScope, type Scope } from 'animejs';

interface UseCharAnimationReturn {
  root: React.RefObject<HTMLDivElement | null>;
}

export function useCharAnimation(): UseCharAnimationReturn {
  const root = useRef<HTMLDivElement>(null);
  const scope = useRef<Scope | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const animationScope = createScope({ root });
    scope.current = animationScope.add(() => {
      animate('.char', {
        y: [
          { to: '-2.75rem', ease: 'outExpo', duration: 600 },
          { to: 0, ease: 'outBounce', duration: 800, delay: 100 },
        ],
        rotate: {
          from: '-1turn',
          delay: 0,
        },
        delay: (_, i) => i * 50,
        ease: 'inOutCirc',
      });
    });

    return () => scope.current?.revert();
  }, []);

  return { root };
}
