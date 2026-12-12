import MomentPage, {
  generateMetadata as momentMetadata,
} from '@/app/(authenticated)/browse/[collection]/[slug]/page';
import CollectionPage, {
  generateMetadata as collectionMetadata,
} from '@/app/(authenticated)/browse/[collection]/page';
import BrowsePage from '@/app/(authenticated)/browse/page';
import DashboardPage from '@/app/(authenticated)/dashboard/page';
import FeaturedPage from '@/app/(authenticated)/featured/page';
import AuthenticatedLayout from '@/app/(authenticated)/layout';
import SuccessPage from '@/app/checkout/success/page';
import OnboardingPage from '@/app/onboarding/page';
import { describe, expect, it, vi } from 'vitest';

const { protect, getCouple } = vi.hoisted(() => ({
  protect: vi.fn(),
  getCouple: vi.fn(),
}));

vi.mock('server-only', () => ({}));
vi.mock('@clerk/nextjs/server', () => ({ auth: { protect } }));
vi.mock('@/app/_actions/getCouple', () => ({ getCouple }));
vi.mock('next/navigation', () => ({
  redirect(path: string) {
    throw new Error(`Redirect to ${path}`);
  },
}));

describe('Page access without proxy redirects', () => {
  const params = Promise.resolve({
    collection: 'core',
    slug: 'sunset-adventure',
  });

  it.each([
    ['dashboard', DashboardPage],
    ['featured', FeaturedPage],
    ['browse', BrowsePage],
    ['collection', () => CollectionPage({ params })],
    ['collection metadata', () => collectionMetadata({ params })],
    ['moment', () => MomentPage({ params })],
    ['moment metadata', () => momentMetadata({ params })],
    ['checkout success', SuccessPage],
    ['onboarding', OnboardingPage],
    ['authenticated layout', () => AuthenticatedLayout({ children: null })],
  ] as const)('requires sign-in for %s', async (_, render) => {
    protect.mockRejectedValueOnce(new Error('Sign in required'));

    await expect(render()).rejects.toThrow('Sign in required');
    expect(getCouple).not.toHaveBeenCalled();
  });

  it('sends users with missing onboarding metadata to the onboarding form', async () => {
    protect.mockResolvedValue({ sessionClaims: {} });

    await expect(DashboardPage()).rejects.toThrow('Redirect to /onboarding');
    await expect(OnboardingPage()).resolves.toBeDefined();
  });

  it('sends onboarded users to their dashboard', async () => {
    protect.mockResolvedValue({
      sessionClaims: { metadata: { onboardingComplete: true } },
    });

    await expect(OnboardingPage()).rejects.toThrow('Redirect to /dashboard');
    await expect(DashboardPage()).resolves.toBeDefined();
  });
});
