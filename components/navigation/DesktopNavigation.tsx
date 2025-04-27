'use client';

import AuthButtons from '@/components/navigation/AuthButtons';
import NavLink from '@/components/navigation/NavLink';
import { usePathname } from 'next/navigation';

type DesktopNavigationProps = {
  items: {
    name: string;
    href: string;
  }[];
};

export default function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();

  return (
    <ul className="hidden items-center space-x-6 lg:flex">
      {items.map((item) => (
        <li key={item.name}>
          <NavLink href={item.href} isActive={pathname === item.href}>
            {item.name}
          </NavLink>
        </li>
      ))}

      <AuthButtons />
    </ul>
  );
}
