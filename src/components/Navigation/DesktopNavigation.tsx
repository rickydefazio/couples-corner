import AuthButton from '@/components/navigation/AuthButton';
import NavLink from '@/components/navigation/NavLink';

type DesktopNavigationProps = {
  items: {
    name: string;
    href: string;
  }[];
  currentPath: string;
  isLoggedIn: boolean;
  onAuthClick: () => void;
};

export default function DesktopNavigation({
  items,
  currentPath,
  isLoggedIn,
  onAuthClick,
}: DesktopNavigationProps) {
  return (
    <ul className="hidden items-center space-x-6 lg:flex">
      {items.map((item) => (
        <li key={item.name}>
          <NavLink href={item.href} isActive={currentPath === item.href}>
            {item.name}
          </NavLink>
        </li>
      ))}
      <li>
        <AuthButton
          isLoggedIn={isLoggedIn}
          onClick={onAuthClick}
          className="border-primary text-primary inline-flex h-9 w-26 items-center justify-center rounded-md border bg-white px-4 py-2 text-sm font-bold shadow-sm transition-all hover:animate-pulse hover:bg-red-50"
        />
      </li>
    </ul>
  );
}
