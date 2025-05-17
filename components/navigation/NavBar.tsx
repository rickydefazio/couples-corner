import DesktopNavigation from '@/components/navigation/DesktopNavigation';
import MobileNavigation from '@/components/navigation/MobileNavigation';
import { auth } from '@clerk/nextjs/server';

export default async function NavBar() {
  const { userId } = await auth();

  const navigationItems = [
    { name: 'Home', href: `${userId ? '/dashboard' : '/'}` },
    { name: 'Journals', href: '/journals', protected: true },
    { name: 'Challenges', href: '/challenges', protected: true },
    { name: 'Memories', href: '/memories', protected: true },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="z-10 flex items-center">
      <DesktopNavigation items={navigationItems} />
      <MobileNavigation items={navigationItems} />
    </nav>
  );
}
