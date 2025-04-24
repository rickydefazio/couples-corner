'use client';

import Link from 'next/link';

import HeartbeatAnimation from '@/components/HeartbeatAnimation';
import NavBar from '@/components/Navigation/NavBar';

export default function Header() {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <section className="flex h-16 items-center justify-between px-4 md:mx-auto md:px-6 lg:container">
        <div className="font-primary text-primary flex items-center gap-1 sm:gap-2">
          <div className="flex items-center">
            <HeartbeatAnimation />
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
