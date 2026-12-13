import NavBar from '@/components/NavBar';
import Footer from '@/components/layout/Footer';
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, expect, it, vi } from 'vitest';

vi.mock('next/navigation', () => ({ usePathname: () => '/' }));
vi.mock('@/components/AuthButton', () => ({ default: () => null }));
vi.mock('@clerk/nextjs', () => ({
  Show: ({ when, children }: { when: string; children: ReactNode }) =>
    when === 'signed-out' ? children : null,
}));

afterEach(cleanup);

function expectGuestLinks(container: HTMLElement) {
  const links = within(container);
  expect(
    links.getByRole('link', { name: 'Featured' }).getAttribute('href')
  ).toBe('/featured');
  for (const name of ['Dashboard', 'Browse']) {
    expect(
      links.getByRole('link', { name }).getAttribute('aria-disabled')
    ).toBe('true');
  }
}

it('lets guests open Featured from the desktop menu, footer and mobile menu', () => {
  render(
    <>
      <NavBar />
      <Footer />
    </>
  );
  const header = screen.getByRole('navigation', { name: '' });
  expectGuestLinks(header);
  expectGuestLinks(screen.getByRole('navigation', { name: 'Footer' }));

  fireEvent.click(within(header).getByRole('button'));
  expectGuestLinks(screen.getByRole('dialog'));
});
