import Link from 'next/link';

type NavLinkProps = {
  href: string;
  isActive: boolean;
  onClick?: () => void;
  className?: string;
  children: React.ReactNode;
};

export default function NavLink({
  href,
  isActive,
  onClick,
  className = '',
  children,
}: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`transition-colors ${
        isActive ? 'text-primary font-bold' : 'text-secondary'
      } hover:text-primary ${className}`}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}
