'use client';

import { useRef, useEffect } from 'react';
import { animate, createScope, createSpring, type Scope } from 'animejs';
import NavBar from '@/components/Navigation/NavBar';
import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  const root = useRef<HTMLDivElement>(null);
  const scope = useRef<Scope | null>(null);

  useEffect(() => {
    if (!root.current) return;

    scope.current = createScope({ root }).add(() => {
      animate('.heart-logo', {
        scale: [
          { to: 1.3, ease: 'inOut(3)', duration: 300 },
          { to: 1, ease: createSpring({ stiffness: 300, damping: 10 }) },
        ],
        loop: true,
      });
    });

    return () => {
      if (scope.current) {
        scope.current.revert();
      }
    };
  }, []);

  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <section className="flex h-16 items-center justify-between px-4 md:mx-auto md:px-6 lg:container">
        <div className="font-primary text-primary flex items-center gap-1 sm:gap-2">
          <div ref={root} className="flex items-center">
            <span className="heart-logo inline-block text-xl sm:text-2xl">
              <Image
                src="/heart.svg"
                alt="Couples Corner"
                width={28}
                height={28}
              />
            </span>
          </div>
          <Link className="text-primary text-2xl lg:text-3xl" href="/">
            Couples Corner
          </Link>
        </div>

        <NavBar />
      </section>
    </header>
  );
}
