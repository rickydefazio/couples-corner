import Dashboard from '@/components/dashboard/Dashboard';
import { CoupleProvider } from '@/contexts/CoupleContext';
import { coreCollection } from '@/lib/data/coreCollection';
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

vi.mock('server-only', () => ({}));

const couple = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  relationshipStartDate: '2022-04-15',
  coupleName: 'Jamie & Alex',
  totalMomentsCompleted: 1,
};

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 3, 14, 23, 59, 59));
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

it('shows the couple, their saved total, and routes to the featured moment and collection', () => {
  const moment = coreCollection[0];
  render(
    <CoupleProvider couple={couple}>
      <Dashboard memories={[]} featuredMoment={moment} />
    </CoupleProvider>
  );

  expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
    couple.coupleName
  );
  expect(screen.getByText('April 15, 2022').getAttribute('datetime')).toBe(
    '2022-04-15'
  );
  expect(
    screen.getByText('moment captured').parentElement?.textContent
  ).toContain('1');
  expect(screen.getByRole('heading', { name: moment.title })).toBeDefined();
  expect(
    screen.getByRole('link', { name: 'View moment' }).getAttribute('href')
  ).toBe('/featured');
  expect(
    screen
      .getByRole('link', { name: 'Browse all moments' })
      .getAttribute('href')
  ).toBe('/browse/core');
});

it('updates both the timer and anniversary at local midnight without reloading', () => {
  render(
    <CoupleProvider couple={couple}>
      <Dashboard memories={[]} featuredMoment={null} />
    </CoupleProvider>
  );

  expect(screen.getByText('day to go')).toBeDefined();
  act(() => vi.advanceTimersByTime(1000));
  expect(screen.getByText('Happy anniversary!')).toBeDefined();
  expect(screen.getByText('years').parentElement?.textContent).toContain('4');
});

it('counts down to the first anniversary and keeps browsing available without a monthly pick', () => {
  render(
    <CoupleProvider
      couple={{
        ...couple,
        relationshipStartDate: '2026-04-14',
        totalMomentsCompleted: 0,
      }}
    >
      <Dashboard memories={[]} featuredMoment={null} />
    </CoupleProvider>
  );

  expect(screen.getByText(/Capture a moment together/)).toBeDefined();
  expect(screen.getByText('365')).toBeDefined();
  expect(
    screen.getByText('moments captured').parentElement?.textContent
  ).toContain('0');
  expect(screen.queryByText('Happy anniversary!')).toBeNull();
  expect(screen.getByRole('link').getAttribute('href')).toBe('/browse/core');
});

it('shows illustrated links, keeps repeats together and expands older memories', () => {
  const memories = coreCollection
    .slice(0, 5)
    .map(({ slug, image, title }, index) => ({
      href: `/browse/core/${slug}`,
      image,
      title,
      count: index === 0 ? 2 : 1,
    }));
  render(
    <CoupleProvider couple={{ ...couple, totalMomentsCompleted: 6 }}>
      <Dashboard memories={memories} featuredMoment={null} />
    </CoupleProvider>
  );

  const gallery = within(screen.getByRole('region', { name: 'Your Memories' }));
  const first = gallery.getByRole('link', {
    name: /Sunset Adventure\.\s*Captured 2 times/,
  });
  expect(first.getAttribute('href')).toBe('/browse/core/sunset-adventure');
  expect(decodeURIComponent(first.querySelector('img')!.src)).toContain(
    '/sunset-picnic.png'
  );
  expect(gallery.getAllByRole('link')).toHaveLength(5);
  const extra = gallery.getByText(memories[4].title).closest('details')!;
  expect(extra.open).toBe(false);
  fireEvent.click(gallery.getByText('Show 1 more memory'));
  expect(extra.open).toBe(true);
  fireEvent.click(gallery.getByText('Show fewer memories'));
  expect(extra.open).toBe(false);
});

it('keeps the dashboard available on a history error without claiming there are no memories', () => {
  render(
    <CoupleProvider couple={couple}>
      <Dashboard memories={null} featuredMoment={coreCollection[0]} />
    </CoupleProvider>
  );
  expect(screen.getByText(/couldn’t load your memories/)).toBeDefined();
  expect(screen.queryByText(/Capture a moment together/)).toBeNull();
  expect(screen.getByRole('link', { name: 'View moment' })).toBeDefined();
});
