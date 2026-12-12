import NavLink from '@/components/NavLink';
import { Show } from '@clerk/nextjs';
import { LockIcon } from 'lucide-react';
import { Fragment } from 'react';

export default function Footer() {
  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Dashboard', href: '/dashboard', protected: true },
    { name: 'Featured', href: '/featured', protected: true },
    { name: 'Browse', href: '/browse/core', protected: true },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
  ];

  const renderNavLinks = () => {
    return navigation.map((item) => {
      if (item.protected) {
        return (
          <Fragment key={`${item.name}-protected`}>
            <Show when="signed-out">
              <NavLink
                key={item.name}
                href={item.href}
                disabled
                className="hover:text-primary flex items-center text-slate-700"
              >
                {item.name}
                <LockIcon className="ml-1 h-3 w-3" />
              </NavLink>
            </Show>
            <Show when="signed-in">
              <NavLink
                key={item.name}
                href={item.href}
                className="hover:text-primary"
              >
                {item.name}
              </NavLink>
            </Show>
          </Fragment>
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
    <footer className="border-t border-slate-200 bg-white">
      <section className="mx-auto max-w-7xl overflow-hidden px-6 pt-8 pb-4 lg:px-8">
        <nav
          aria-label="Footer"
          className="-mb-6 flex flex-wrap justify-center gap-x-12 gap-y-3 text-sm/6"
        >
          {renderNavLinks()}
        </nav>
        <br />
        <p className="mt-10 text-center text-sm/6 text-slate-700">
          &copy; 2025–{new Date().getFullYear()} · Developed by{' '}
          <a
            href="https://linkedin.com/in/rickydefazio"
            target="_blank"
            className="text-primary font-bold"
          >
            Ricky DeFazio
          </a>
        </p>
      </section>
    </footer>
  );
}
