'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavLinkProps = {
  href: string;
  onClick?: () => void;
  children: React.ReactNode;
};

export default function NavLink({ href, onClick, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`transition-colors ${
        isActive ? 'text-primary font-bold' : 'text-gray-700'
      } hover:text-primary`}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
