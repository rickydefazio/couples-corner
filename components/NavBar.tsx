import DesktopNavigation from '@/components/DesktopNavigation';
import MobileNavigation from '@/components/MobileNavigation';

export default function NavBar() {
  const navigationItems = [
    { name: 'Home', href: '/' },
    { name: 'Dashboard', href: '/dashboard', protected: true },
    { name: 'Featured', href: '/featured', protected: true },
    { name: 'Browse', href: '/browse/core', protected: true },
  ];

  return (
    <nav className="z-10 flex items-center">
      <DesktopNavigation items={navigationItems} />
      <MobileNavigation items={navigationItems} />
    </nav>
  );
}
