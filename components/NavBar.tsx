import DesktopNavigation from '@/components/DesktopNavigation';
import MobileNavigation from '@/components/MobileNavigation';
import { auth } from '@clerk/nextjs/server';

export default async function NavBar() {
  const { userId } = await auth();

  const navigationItems = [
    { name: 'Home', href: userId ? '/dashboard' : '/' },
    { name: 'Featured', href: '/featured', protected: true },
    { name: 'Collection', href: '/collection', protected: true },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="z-10 flex items-center">
      <DesktopNavigation items={navigationItems} />
      <MobileNavigation items={navigationItems} />
    </nav>
  );
}
