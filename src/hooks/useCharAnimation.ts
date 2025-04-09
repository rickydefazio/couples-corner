// hooks/useCharAnimation.ts
import { useEffect, useRef } from 'react';
import { animate, createScope } from 'animejs';

export function useCharAnimation() {
  const root = useRef<HTMLDivElement>(null);
  const scope = useRef<ReturnType<typeof createScope> | null>(null);

  useEffect(() => {
    if (!root.current) return;

    const animationScope = createScope({ root });
    scope.current = animationScope.add(() => {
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
    });

    return () => {
      if (scope.current) {
        scope.current.revert();
      }
    };
  }, []);

  return { root };
}
