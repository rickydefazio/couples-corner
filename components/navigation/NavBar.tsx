import DesktopNavigation from '@/components/navigation/DesktopNavigation';
import MobileNavigation from '@/components/navigation/MobileNavigation';

const navigationItems = [
  { name: 'Home', href: '/' },
  { name: 'Dashboard', href: '/dashboard', protected: true },
  { name: 'Timeline', href: '/timeline', protected: true },
  { name: 'Challenges', href: '/challenges', protected: true },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Contact', href: '/contact' },
];

export default function NavBar() {
  return (
    <nav className="z-10 flex items-center">
      <DesktopNavigation items={navigationItems} />
      <MobileNavigation items={navigationItems} />
    </nav>
  );
}
