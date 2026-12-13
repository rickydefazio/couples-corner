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
import PublicLayout from '@/app/(public)/layout';
import OnboardingPage from '@/app/onboarding/page';
import { getMemories } from '@/lib/supabase/memories';
import { renderToStaticMarkup } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { auth, protect, getUser, getCouple, getOrCreateOnboardingProfileId } =
  vi.hoisted(() => ({
    auth: vi.fn(),
    protect: vi.fn(),
    getUser: vi.fn(async (id: string) => ({ id, publicMetadata: {} })),
    getCouple: vi.fn(),
    getOrCreateOnboardingProfileId: vi.fn(),
  }));

vi.mock('server-only', () => ({}));
vi.mock('@clerk/nextjs/server', () => ({
  auth: Object.assign(auth, { protect }),
  clerkClient: async () => ({ users: { getUser } }),
}));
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
  beforeEach(() => {
    vi.resetAllMocks();
  });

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

  it('only redirects signed-in visitors with unfinished setup on public pages', async () => {
    const session = { userId: 'user_a', sessionClaims: {} };
    auth.mockResolvedValueOnce({ userId: null }).mockResolvedValue(session);
    const render = () => PublicLayout({ children: 'Home' });
    expect(await render()).toBe('Home');
    await expect(render()).rejects.toThrow('Redirect to /onboarding');
    getUser.mockResolvedValueOnce({
      id: session.userId,
      publicMetadata: { onboardingComplete: true },
    });
    expect(await render()).toBe('Home');
  });

  it('does not use another account’s completion status', async () => {
    protect.mockResolvedValueOnce({ userId: 'user_a', sessionClaims: {} });
    getUser.mockResolvedValueOnce({
      id: 'user_b',
      publicMetadata: { onboardingComplete: true },
    });
    await expect(DashboardPage()).rejects.toThrow('Redirect to /onboarding');
    expect(getMemories).not.toHaveBeenCalled();
  });

  it('stops before reading dashboard data if Clerk cannot verify completion', async () => {
    protect.mockResolvedValueOnce({ userId: 'user_a', sessionClaims: {} });
    getUser.mockRejectedValueOnce(new Error('Clerk unavailable'));

    await expect(DashboardPage()).rejects.toThrow('Clerk unavailable');
    expect(getMemories).not.toHaveBeenCalled();
  });

  it('offers resume after a reload with a profile but no completed claim', async () => {
    protect.mockResolvedValueOnce({ userId: 'user_b', sessionClaims: {} });
    getOrCreateOnboardingProfileId.mockResolvedValueOnce('saved');
    expect((await OnboardingPage()).props.hasProfile).toBe(true);
    expect(getOrCreateOnboardingProfileId).toHaveBeenLastCalledWith('user_b');
  });

  it.each([{}, { metadata: { onboardingComplete: false } }])(
    'opens the dashboard when Clerk has saved completion but the token still has %j',
    async (sessionClaims) => {
      protect.mockResolvedValue({ userId: 'user_b', sessionClaims });
      const user = {
        id: 'user_b',
        publicMetadata: { onboardingComplete: true },
      };
      getUser.mockResolvedValue(user);
      vi.mocked(getMemories).mockResolvedValueOnce([]);

      await expect(OnboardingPage()).rejects.toThrow('Redirect to /dashboard');
      expect((await DashboardPage()).props.memories).toEqual([]);
      expect(getUser).toHaveBeenLastCalledWith('user_b');
      expect(getMemories).toHaveBeenLastCalledWith('user_b');
    }
  );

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
    expect(getUser).not.toHaveBeenCalled();
  });
});
