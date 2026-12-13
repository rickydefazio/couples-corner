'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavLinkProps = {
  href: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
};

export default function NavLink({
  href,
  onClick,
  children,
  className = '',
  disabled = false,
}: NavLinkProps) {
  const pathname = usePathname();

  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  const handleClick = (e: React.MouseEvent) => {
    if (disabled) {
      e.preventDefault();
      return;
    }
    onClick?.();
  };

  return (
    <Link
      href={disabled ? '#' : href}
      prefetch={pathname === '/onboarding' ? false : null}
      className={`transition-colors ${
        isActive ? 'text-primary font-bold' : 'text-slate-700'
      } hover:text-primary ${disabled && 'cursor-not-allowed opacity-60 hover:text-slate-700'} ${className}`}
      onClick={handleClick}
      aria-disabled={disabled}
    >
      {children}
    </Link>
  );
}
