import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavBar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => {
    return pathname === path;
  };

  const handleAuthClick = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <nav className="z-10 flex items-center gap-6">
      {/* Hamburger button for mobile */}
      <button
        onClick={toggleMenu}
        className="flex cursor-pointer flex-col items-center justify-center gap-1.5 md:hidden"
        aria-label="Toggle menu"
      >
        <span
          className={`block h-0.5 w-6 bg-gray-600 transition-transform duration-300 ${
            isMenuOpen ? 'translate-y-2 rotate-45' : ''
          }`}
        ></span>
        <span
          className={`block h-0.5 w-6 bg-gray-600 transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-0' : ''
          }`}
        ></span>
        <span
          className={`block h-0.5 w-6 bg-gray-600 transition-transform duration-300 ${
            isMenuOpen ? '-translate-y-2 -rotate-45' : ''
          }`}
        ></span>
      </button>

      {/* Desktop navigation */}
      <ul className="hidden items-center space-x-6 md:!flex">
        <li>
          <Link
            href="/"
            className={`transition-colors hover:text-[#e74c3c] ${
              isActive('/') ? 'font-bold text-[#e74c3c]' : 'text-gray-600'
            }`}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/challenges"
            className={`transition-colors hover:text-[#e74c3c] ${
              isActive('/challenges')
                ? 'font-bold text-[#e74c3c]'
                : 'text-gray-600'
            }`}
          >
            Challenges
          </Link>
        </li>
        <li>
          <Link
            href="/pricing"
            className={`transition-colors hover:text-[#e74c3c] ${
              isActive('/pricing')
                ? 'font-bold text-[#e74c3c]'
                : 'text-gray-600'
            }`}
          >
            Pricing
          </Link>
        </li>
        <li>
          <button
            onClick={handleAuthClick}
            className="cursor-pointer rounded-full bg-[#e74c3c] px-4 py-2 text-base font-bold text-white shadow-md transition-all hover:-translate-y-1 hover:bg-[#c0392b] hover:shadow-lg"
          >
            {isLoggedIn ? 'Sign Out' : 'Sign In'}
          </button>
        </li>
      </ul>

      {/* Mobile menu backdrop */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={toggleMenu}
          aria-hidden="true"
        />
      )}

      {/* Mobile navigation */}
      <div
        ref={menuRef}
        className={`fixed top-0 right-0 z-50 h-full w-[280px] bg-white transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col p-8">
          <div className="mb-8 flex justify-end">
            <button
              onClick={toggleMenu}
              className="cursor-pointer text-gray-600"
              aria-label="Close menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <ul className="flex flex-1 flex-col items-center justify-center space-y-6">
            <li>
              <Link
                href="/"
                className={`text-xl transition-colors hover:text-[#e74c3c] ${
                  isActive('/') ? 'font-bold text-[#e74c3c]' : 'text-gray-600'
                }`}
                onClick={toggleMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/challenges"
                className={`text-xl transition-colors hover:text-[#e74c3c] ${
                  isActive('/challenges')
                    ? 'font-bold text-[#e74c3c]'
                    : 'text-gray-600'
                }`}
                onClick={toggleMenu}
              >
                Challenges
              </Link>
            </li>
            <li>
              <Link
                href="/pricing"
                className={`text-xl transition-colors hover:text-[#e74c3c] ${
                  isActive('/pricing')
                    ? 'font-bold text-[#e74c3c]'
                    : 'text-gray-600'
                }`}
                onClick={toggleMenu}
              >
                Pricing
              </Link>
            </li>
            <li>
              <button
                onClick={() => {
                  handleAuthClick();
                  toggleMenu();
                }}
                className="cursor-pointer rounded-full bg-[#e74c3c] px-6 py-3 text-xl font-bold text-white shadow-md transition-all hover:bg-[#c0392b]"
              >
                {isLoggedIn ? 'Sign Out' : 'Sign In'}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
