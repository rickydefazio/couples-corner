'use client';

import DesktopNavigation from '@/components/DesktopNavigation';
import MobileNavigation from '@/components/MobileNavigation';
import { useUser } from '@clerk/nextjs';

export default function NavBar() {
  const { user } = useUser();

  const navigationItems = [
    { name: 'Home', href: user ? '/dashboard' : '/' },
    { name: 'Featured', href: '/featured', protected: true },
    { name: 'Browse', href: '/browse', protected: true },
  ];

  return (
    <nav className="z-10 flex items-center">
      <DesktopNavigation items={navigationItems} />
      <MobileNavigation items={navigationItems} />
    </nav>
  );
}
