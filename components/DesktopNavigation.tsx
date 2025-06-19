import AuthButton from '@/components/AuthButton';
import NavLink from '@/components/NavLink';
import { SignedIn, SignedOut } from '@clerk/nextjs';
import { LockIcon } from 'lucide-react';
import { Fragment } from 'react';

type DesktopNavigationProps = {
  items: {
    name: string;
    href: string;
    protected?: boolean;
  }[];
};

export default function DesktopNavigation({ items }: DesktopNavigationProps) {
  const renderLinks = () => {
    return items.map((item) => {
      if (item.protected) {
        return (
          <Fragment key={`${item.name}-protected`}>
            <SignedOut>
              <NavLink
                key={item.name}
                href={item.href}
                disabled
                className="flex items-center"
              >
                {item.name}
                <LockIcon className="ml-1 h-3 w-3" />
              </NavLink>
            </SignedOut>
            <SignedIn>
              <NavLink key={item.name} href={item.href}>
                {item.name}
              </NavLink>
            </SignedIn>
          </Fragment>
        );
      }
      return (
        <NavLink key={item.name} href={item.href}>
          {item.name}
        </NavLink>
      );
    });
  };

  return (
    <div className="hidden items-center space-x-6 lg:flex">
      {renderLinks()}
      <AuthButton />
    </div>
  );
}
