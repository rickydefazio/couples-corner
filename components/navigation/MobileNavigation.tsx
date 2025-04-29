'use client';

import AuthButtons from '@/components/navigation/AuthButtons';
import HamburgerButton from '@/components/navigation/HamburgerButton';
import NavLink from '@/components/navigation/NavLink';
import useScrollLock from '@/hooks/useScrollLock';
import { FocusTrap } from 'focus-trap-react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

type MobileNavigationProps = {
  items: {
    name: string;
    href: string;
  }[];
};

export default function MobileNavigation({ items }: MobileNavigationProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useScrollLock(isMenuOpen);

  return (
    <>
      <HamburgerButton isOpen={isMenuOpen} onClick={toggleMenu} />

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={toggleMenu}
          aria-hidden="true"
        />
      )}

      <FocusTrap
        active={isMenuOpen}
        focusTrapOptions={{
          clickOutsideDeactivates: true,
          escapeDeactivates: () => {
            setIsMenuOpen(false);
            return true;
          },
        }}
      >
        <div
          className={`fixed top-0 right-0 z-50 h-full w-full bg-white transition-transform duration-300 ease-in-out sm:w-[60%] lg:hidden pointer-coarse:landscape:w-full ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col p-8 pt-16">
            <ul className="flex flex-1 flex-col items-center justify-center space-y-6 pointer-coarse:landscape:flex-row pointer-coarse:landscape:flex-wrap pointer-coarse:landscape:space-y-0 pointer-coarse:landscape:space-x-6">
              {items.map((item) => (
                <li key={item.name}>
                  <NavLink
                    href={item.href}
                    isActive={pathname === item.href}
                    onClick={toggleMenu}
                    className="text-xl"
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
              <AuthButtons />
            </ul>
          </div>
        </div>
      </FocusTrap>
    </>
  );
}
