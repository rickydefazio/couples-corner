'use client';

import AuthButton from '@/components/AuthButton';
import NavLink from '@/components/NavLink';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { SignedIn, SignedOut } from '@clerk/nextjs';
import { LockIcon, MenuIcon } from 'lucide-react';
import { Fragment, useState } from 'react';

type MobileNavigationProps = {
  items: {
    name: string;
    href: string;
    protected?: boolean;
  }[];
};

export default function MobileNavigation({ items }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => {
    setIsOpen(false);
  };

  const renderLinks = () => {
    return items.map((item) => {
      if (item.protected) {
        return (
          <Fragment key={`${item.name}-protected`}>
            <SignedIn>
              <NavLink
                key={item.name}
                href={item.href}
                onClick={closeMenu}
                className="text-lg"
              >
                {item.name}
              </NavLink>
            </SignedIn>
            <SignedOut>
              <NavLink
                key={item.name}
                href={item.href}
                onClick={closeMenu}
                disabled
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
          onClick={closeMenu}
          className="text-lg"
        >
          {item.name}
        </NavLink>
      );
    });
  };

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger className="cursor-pointer xl:hidden">
          <MenuIcon className="h-8 w-8 text-slate-700" />
        </SheetTrigger>
        <SheetContent
          onPointerDownOutside={(e) => {
            e.preventDefault();

            closeMenu();
          }}
          side="right"
          className="w-full bg-white p-0 pointer-coarse:landscape:w-full"
        >
          <SheetHeader className="relative">
            <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
          </SheetHeader>
          <div className="flex h-full flex-col p-8 pt-16">
            <div className="flex flex-1 flex-col items-center justify-center space-y-6 pointer-coarse:landscape:flex-row pointer-coarse:landscape:flex-wrap pointer-coarse:landscape:space-y-0 pointer-coarse:landscape:space-x-6">
              {renderLinks()}
              <AuthButton onClick={closeMenu} />
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
