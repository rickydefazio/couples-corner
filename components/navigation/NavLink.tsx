'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavLinkProps = {
  href: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
};

export default function NavLink({
  href,
  onClick,
  children,
  className = '',
}: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`transition-colors ${
        isActive ? 'text-primary font-bold' : 'text-slate-700'
      } hover:text-primary ${className}`}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
