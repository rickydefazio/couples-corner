'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <nav className='absolute top-4 right-6 z-10'>
      <ul className='flex items-center space-x-6'>
        <li>
          <Link
            href='/'
            className={`transition-colors hover:text-[#e74c3c] ${
              isActive('/') ? 'text-[#e74c3c] font-bold' : 'text-gray-600'
            }`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href='/pricing'
            className={`transition-colors hover:text-[#e74c3c] ${
              isActive('/pricing')
                ? 'text-[#e74c3c] font-bold'
                : 'text-gray-600'
            }`}
          >
            Pricing
          </Link>
        </li>
      </ul>
    </nav>
  );
}
