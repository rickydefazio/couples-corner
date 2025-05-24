import Link from 'next/link';

import Logo from '@/components/Logo';
import NavBar from '@/components/NavBar';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 shadow-sm">
      <section className="flex h-16 items-center justify-between px-4 md:mx-auto md:px-6 xl:container">
        <Link
          className="font-primary text-primary flex h-full items-center gap-1 text-2xl sm:gap-2 lg:text-3xl"
          href="/"
        >
          <span className="flex items-center">
            <Logo width={32} height={32} className="h-6 w-6 lg:h-8 lg:w-8" />
          </span>
          Couples Corner
        </Link>

        <NavBar />
      </section>
    </header>
  );
}
