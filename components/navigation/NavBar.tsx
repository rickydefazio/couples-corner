import DesktopNavigation from '@/components/navigation/DesktopNavigation';
import MobileNavigation from '@/components/navigation/MobileNavigation';

const navigationItems = [
  { name: 'Home', href: '/' },
  { name: 'Timeline', href: '/timeline' },
  { name: 'Challenges', href: '/challenges' },
  { name: 'Pricing', href: '/pricing' },
  { name: 'Contact', href: '/contact' },
];

export default function NavBar() {
  return (
    <nav className="z-10 flex items-center gap-6">
      <DesktopNavigation items={navigationItems} />
      <MobileNavigation items={navigationItems} />
    </nav>
  );
}
