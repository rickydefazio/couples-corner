import NavLink from '@/components/navigation/NavLink';
import { SignedIn } from '@clerk/nextjs';

type DesktopNavigationProps = {
  items: {
    name: string;
    href: string;
    protected?: boolean;
  }[];
  authButtons: React.ReactNode;
};

export default function DesktopNavigation({
  items,
  authButtons,
}: DesktopNavigationProps) {
  const renderLinks = () => {
    return items.map((item) => {
      if (item.protected) {
        return (
          <SignedIn key={`${item.name}-protected`}>
            <NavLink key={item.name} href={item.href}>
              {item.name}
            </NavLink>
          </SignedIn>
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
      {authButtons}
    </div>
  );
}
