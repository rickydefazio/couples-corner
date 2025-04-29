import AuthButtons from '@/components/navigation/AuthButtons';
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
  const authButtons = <AuthButtons />;

  return (
    <nav className="z-10 flex items-center">
      <DesktopNavigation items={navigationItems} authButtons={authButtons} />
      <MobileNavigation items={navigationItems} authButtons={authButtons} />
    </nav>
  );
}
