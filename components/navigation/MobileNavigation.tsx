'use client';

import HamburgerButton from '@/components/navigation/HamburgerButton';
import NavLink from '@/components/navigation/NavLink';
import useScrollLock from '@/hooks/useScrollLock';
import { SignedIn, SignedOut } from '@clerk/nextjs';
import { FocusTrap } from 'focus-trap-react';
import { LockIcon } from 'lucide-react';
import { Fragment, useState } from 'react';

type MobileNavigationProps = {
  items: {
    name: string;
    href: string;
    protected?: boolean;
  }[];
  authButtons: React.ReactNode;
};

export default function MobileNavigation({
  items,
  authButtons,
}: MobileNavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useScrollLock(isMenuOpen);

  const renderLinks = () => {
    return items.map((item) => {
      if (item.protected) {
        return (
          <Fragment key={`${item.name}-protected`}>
            <SignedIn>
              <NavLink
                key={item.name}
                href={item.href}
                onClick={toggleMenu}
                className="text-lg"
              >
                {item.name}
              </NavLink>
            </SignedIn>
            <SignedOut>
              <NavLink
                key={item.name}
                href={item.href}
                onClick={toggleMenu}
                className="flex items-center text-lg"
              >
                {item.name}
                <LockIcon className="ml-1 h-4 w-4" />
              </NavLink>
            </SignedOut>
          </Fragment>
        );
      }

      return (
        <NavLink
          key={item.name}
          href={item.href}
          onClick={toggleMenu}
          className="text-lg"
        >
          {item.name}
        </NavLink>
      );
    });
  };

  return (
    <>
      <HamburgerButton isOpen={isMenuOpen} onClick={toggleMenu} />

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 xl:hidden"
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
          className={`fixed top-0 right-0 z-50 h-full w-full bg-white transition-transform duration-300 ease-in-out sm:w-[60%] xl:hidden pointer-coarse:landscape:w-full ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col p-8 pt-16">
            <div className="flex flex-1 flex-col items-center justify-center space-y-6 pointer-coarse:landscape:flex-row pointer-coarse:landscape:flex-wrap pointer-coarse:landscape:space-y-0 pointer-coarse:landscape:space-x-6">
              {renderLinks()}
              {authButtons}
            </div>
          </div>
        </div>
      </FocusTrap>
    </>
  );
}
