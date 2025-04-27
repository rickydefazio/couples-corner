'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';

import DesktopNavigation from '@/components/navigation/DesktopNavigation';
import HamburgerButton from '@/components/navigation/HamburgerButton';
import MobileNavigation from '@/components/navigation/MobileNavigation';
import useScrollLock from '@/hooks/useScrollLock';

const navigationItems = [
  { name: 'Home', href: '/' },
  { name: 'Timeline', href: '/timeline' },
  { name: 'Challenges', href: '/challenges' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Contact', href: '/contact' },
];

export default function NavBar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleAuthClick = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useScrollLock(isMenuOpen);

  return (
    <nav className="z-10 flex items-center gap-6">
      <HamburgerButton isOpen={isMenuOpen} onClick={toggleMenu} />

      <DesktopNavigation
        items={navigationItems}
        currentPath={pathname}
        isLoggedIn={isLoggedIn}
        onAuthClick={handleAuthClick}
      />

      <MobileNavigation
        items={navigationItems}
        currentPath={pathname}
        isOpen={isMenuOpen}
        isLoggedIn={isLoggedIn}
        onAuthClick={handleAuthClick}
        onLinkClick={toggleMenu}
      />
    </nav>
  );
}
