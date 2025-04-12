'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavBar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const isActive = (path: string) => {
    return pathname === path;
  };

  const handleAuthClick = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <nav className='z-10 flex items-center gap-6'>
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
            href='/challenges'
            className={`transition-colors hover:text-[#e74c3c] ${
              isActive('/challenges')
                ? 'text-[#e74c3c] font-bold'
                : 'text-gray-600'
            }`}
          >
            Challenges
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
        <li>
          <Link
            href='/about'
            className={`transition-colors hover:text-[#e74c3c] ${
              isActive('/about') ? 'text-[#e74c3c] font-bold' : 'text-gray-600'
            }`}
          >
            About
          </Link>
        </li>
        <li>
          <button
            onClick={handleAuthClick}
            className='bg-[#e74c3c] text-white px-4 py-2 text-base rounded-full font-bold shadow-md transition-all hover:bg-[#c0392b] hover:-translate-y-1 hover:shadow-lg cursor-pointer'
          >
            {isLoggedIn ? 'Sign Out' : 'Sign In'}
          </button>
        </li>
      </ul>
    </nav>
  );
}
