import MomentPage, {
  generateMetadata as momentMetadata,
} from '@/app/(authenticated)/browse/[collection]/[slug]/page';
import CollectionPage, {
  generateMetadata as collectionMetadata,
} from '@/app/(authenticated)/browse/[collection]/page';
import BrowsePage from '@/app/(authenticated)/browse/page';
import DashboardPage from '@/app/(authenticated)/dashboard/page';
import AuthenticatedLayout from '@/app/(authenticated)/layout';
import FeaturedPage from '@/app/(public)/featured/page';
import OnboardingPage from '@/app/onboarding/page';
import { getMemories } from '@/lib/supabase/memories';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

const { protect, getCouple, getOrCreateOnboardingProfileId } = vi.hoisted(
  () => ({
    protect: vi.fn(),
    getCouple: vi.fn(),
    getOrCreateOnboardingProfileId: vi.fn(),
  })
);

vi.mock('server-only', () => ({}));
vi.mock('@clerk/nextjs/server', () => ({ auth: { protect } }));
vi.mock('@/app/_actions/getCouple', () => ({ getCouple }));
vi.mock('@/lib/supabase/memories', () => ({ getMemories: vi.fn() }));
vi.mock('@/lib/supabase/onboarding', () => ({
  getOrCreateOnboardingProfileId,
}));
vi.mock('next/server', () => ({ connection: vi.fn() }));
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

  it('shows the featured moment without sign-in or a couple profile', async () => {
    const page = await FeaturedPage();
    expect(page.props.moment.title).toBeTruthy();
    expect(protect).not.toHaveBeenCalled();
    expect(getMemories).not.toHaveBeenCalled();
    expect(getCouple).not.toHaveBeenCalled();
  });

  it.each([
    ['dashboard', DashboardPage],
    ['browse', BrowsePage],
    ['collection', () => CollectionPage({ params })],
    ['collection metadata', () => collectionMetadata({ params })],
    ['moment', () => MomentPage({ params })],
    ['moment metadata', () => momentMetadata({ params })],
    ['onboarding', OnboardingPage],
    ['authenticated layout', () => AuthenticatedLayout({ children: null })],
  ] as const)('requires sign-in for %s', async (_, render) => {
    protect.mockRejectedValueOnce(new Error('Sign in required'));

    await expect(render()).rejects.toThrow('Sign in required');
    expect(getMemories).not.toHaveBeenCalled();
    expect(getCouple).not.toHaveBeenCalled();
  });

  it('sends users with missing onboarding metadata to the onboarding form', async () => {
    protect.mockResolvedValue({ userId: 'user_a', sessionClaims: {} });
    getOrCreateOnboardingProfileId.mockResolvedValueOnce(null);

    await expect(DashboardPage()).rejects.toThrow('Redirect to /onboarding');
    expect((await OnboardingPage()).props.hasProfile).toBe(false);
  });

  it('offers resume after a reload with a profile but no completed claim', async () => {
    protect.mockResolvedValueOnce({ userId: 'user_b', sessionClaims: {} });
    getOrCreateOnboardingProfileId.mockResolvedValueOnce('saved');
    expect((await OnboardingPage()).props.hasProfile).toBe(true);
    expect(getOrCreateOnboardingProfileId).toHaveBeenLastCalledWith('user_b');
  });

  it('offers a retry when the profile lookup fails', async () => {
    protect.mockResolvedValueOnce({ userId: 'user_b', sessionClaims: {} });
    getOrCreateOnboardingProfileId.mockRejectedValueOnce(new Error('internal'));
    const page = renderToStaticMarkup(await OnboardingPage());
    expect(page).toContain('Try again');
    expect(page).not.toContain('internal');
    expect(page).not.toContain('<form');
  });

  it('sends onboarded users to their dashboard', async () => {
    protect.mockResolvedValue({
      userId: 'user_a',
      sessionClaims: { metadata: { onboardingComplete: true } },
    });

    await expect(OnboardingPage()).rejects.toThrow('Redirect to /dashboard');
    vi.mocked(getMemories).mockResolvedValueOnce([]);
    expect((await DashboardPage()).props.memories).toEqual([]);
    expect(getMemories).toHaveBeenCalledWith('user_a');
  });
});
