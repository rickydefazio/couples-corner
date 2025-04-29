import Link from 'next/link';

type NavLinkProps = {
  href: string;
  isActive: boolean;
  onClick?: () => void;
  children: React.ReactNode;
};

export default function NavLink({
  href,
  isActive,
  onClick,
  children,
}: NavLinkProps) {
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
