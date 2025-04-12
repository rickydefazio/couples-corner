'use client';

import NavBar from './NavBar';
import { useRef, useEffect } from 'react';
import { animate, createScope, createSpring, type Scope } from 'animejs';

export default function Header() {
  const root = useRef<HTMLElement>(null);
  const scope = useRef<Scope | null>(null);

  useEffect(() => {
    if (!root.current) return;

    scope.current = createScope({ root }).add(() => {
      animate('.heart-logo', {
        scale: [
          { to: 1.3, ease: 'inOut(3)', duration: 300 },
          { to: 1, ease: createSpring({ stiffness: 300, damping: 10 }) }
        ],
        loop: true
      });
    });

    return () => {
      if (scope.current) {
        scope.current.revert();
      }
    };
  }, []);

  return (
    <header className='border-b border-slate-200 bg-white flex justify-center w-full'>
      <div className='container flex h-16 px-4 md:px-6 items-center justify-between w-full'>
        <div className='flex items-center gap-1 sm:gap-2 logo-container font-primary text-color-primary'>
          <span ref={root} className='inline-block'>
            <span className='heart-logo text-xl sm:text-2xl inline-block'>
              ❤️
            </span>
          </span>
          <span className='text-base sm:text-xl md:text-2xl lg:text-3xl'>
            Couples Corner
          </span>
        </div>

        <NavBar />
      </div>
    </header>
  );
}
