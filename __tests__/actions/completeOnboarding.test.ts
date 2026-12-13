// @vitest-environment node
import { completeOnboarding } from '@/app/_actions/completeOnboarding';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const { auth, clerkClient, updateUserMetadata } = vi.hoisted(() => ({
  auth: vi.fn(),
  clerkClient: vi.fn(),
  updateUserMetadata: vi.fn(),
}));

vi.mock('server-only', () => ({}));
vi.mock('@clerk/nextjs/server', () => ({ auth, clerkClient }));

// Exercise the installed Supabase client up to the HTTP boundary.
const request = vi.fn<typeof fetch>();
const userId = 'user_a';
const session = { userId, getToken: async () => 'session-token' };
const profile = {
  id: '00000000-0000-4000-8000-000000000001',
  clerk_id: userId,
  couple_name: 'Sam & Alex',
  relationship_start_date: '2020-02-29',
  total_moments_completed: 0,
};
const initial = { success: false, message: '', coupleId: '' };
const fields = {
  firstName: 'Sam',
  partnerFirstName: 'Alex',
  relationshipStartDate: '2020-02-29',
};

function form(values: Record<string, string> = fields) {
  const data = new FormData();
  for (const [key, value] of Object.entries(values)) data.set(key, value);
  return data;
}

const submit = (changes: Record<string, string> = {}) =>
  completeOnboarding(initial, form({ ...fields, ...changes }));
const resume = () => completeOnboarding(initial, form({ intent: 'resume' }));

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-12-12T02:00:00Z'));
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.invalid');
  vi.stubEnv('NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'test-key');
  vi.stubGlobal('fetch', request);
  auth.mockResolvedValue(session);
  clerkClient.mockResolvedValue({ users: { updateUserMetadata } });
  request.mockImplementation(async (_, options) =>
    options?.method === 'POST'
      ? new Response(null, { status: 201 })
      : Response.json([profile])
  );
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

describe('onboarding validation', () => {
  it.each([
    ['firstName', ' \t\u00a0', /your first name/i],
    ['partnerFirstName', ' \n ', /partner's first name/i],
    ['relationshipStartDate', '', /valid/i],
    ['relationshipStartDate', '2025-02-29', /valid/i],
    ['relationshipStartDate', '2024-04-31', /valid/i],
    ['relationshipStartDate', '2024-13-01', /valid/i],
    ['relationshipStartDate', '2024-00-00', /valid/i],
    ['relationshipStartDate', '2024-2-3', /valid/i],
    ['relationshipStartDate', ' 2024-02-03 ', /valid/i],
    ['relationshipStartDate', '2024-01-01T00:00:00Z', /valid/i],
    ['relationshipStartDate', '2026-12-13', /today/i],
    ['relationshipStartDate', '1926-12-11', /100 years/i],
    ['timeZone', 'Invalid/Zone', /time zone/i],
    ['timeZone', '+23:59', /time zone/i],
  ] as const)(
    'rejects %s = "%s" before writing',
    async (key, value, message) => {
      const result = await submit({ [key]: value });
      expect(result).toMatchObject({ success: false, coupleId: '' });
      expect(result.message).toMatch(message);
      expect(request).not.toHaveBeenCalled();
      expect(clerkClient).not.toHaveBeenCalled();
    }
  );

  it.each(Object.keys(fields))(
    'rejects missing and non-text %s without echoing files',
    async (key) => {
      const data = form();
      data.delete(key);
      expect((await completeOnboarding(initial, data)).success).toBe(false);
      data.set(key, new File(['private'], 'private.txt'));
      const result = await completeOnboarding(initial, data);
      expect(result.success).toBe(false);
      expect(result.formData).toMatchObject({ [key]: '' });
      expect(request).not.toHaveBeenCalled();
    }
  );

  it('keeps the other values when a name is blank', async () => {
    expect(
      (await submit({ firstName: ' ', partnerFirstName: ' Alex ' })).formData
    ).toEqual({ ...fields, firstName: '' });
  });

  it('uses the server clock and local calendar across midnight in both directions', async () => {
    const date = { relationshipStartDate: '2026-12-12', today: '2099-01-01' };
    expect(
      (await submit({ ...date, timeZone: 'America/New_York' })).success
    ).toBe(false);
    expect((await submit(date)).success).toBe(true);
    vi.setSystemTime(new Date('2026-12-12T21:00:00Z'));
    const tomorrow = { relationshipStartDate: '2026-12-13' };
    expect((await submit(tomorrow)).success).toBe(false);
    expect(
      (await submit({ ...tomorrow, timeZone: 'Asia/Tokyo' })).success
    ).toBe(true);
  });

  it('includes the oldest allowed day', async () => {
    expect(
      (await submit({ relationshipStartDate: '1926-12-12' })).success
    ).toBe(true);
  });
});

describe('onboarding and recovery', () => {
  it('trims and normalizes names, accepts leap day and ignores forged ownership and totals', async () => {
    const result = await submit({
      firstName: '  sAM  ',
      partnerFirstName: '\taleX ',
      clerk_id: 'user_b',
      total_moments_completed: '10',
      id: 'forged',
    });
    expect(result).toMatchObject({ success: true, coupleId: profile.id });
    const [[post, insert], [get, read]] = request.mock.calls;
    expect(new URL(String(post)).pathname).toBe('/rest/v1/couples');
    expect(new URL(String(post)).searchParams.get('on_conflict')).toBe(
      'clerk_id'
    );
    expect(new Headers(insert?.headers).get('Prefer')).toContain(
      'resolution=ignore-duplicates'
    );
    expect(JSON.parse(String(insert?.body))).toEqual({
      clerk_id: userId,
      couple_name: 'Sam & Alex',
      relationship_start_date: '2020-02-29',
    });
    expect(read?.method).toBe('GET');
    expect(new URL(String(get)).searchParams.get('clerk_id')).toBe('eq.user_a');
    expect(new Headers(read?.headers).get('Authorization')).toBe(
      'Bearer session-token'
    );
    expect(updateUserMetadata).toHaveBeenCalledExactlyOnceWith(userId, {
      publicMetadata: { onboardingComplete: true },
    });
  });

  it('requires authentication even on resume and handles a failed auth service', async () => {
    auth
      .mockResolvedValueOnce({ userId: null })
      .mockRejectedValueOnce(new Error('internal'));
    expect((await resume()).message).toMatch(/sign in/i);
    expect((await submit()).message).toMatch(/try again/i);
    expect(request).not.toHaveBeenCalled();
    expect(clerkClient).not.toHaveBeenCalled();
  });

  it('does not rewrite either service for an already completed session', async () => {
    auth.mockResolvedValue({
      ...session,
      sessionClaims: { metadata: { onboardingComplete: true } },
    });
    expect(await submit()).toMatchObject({
      success: true,
      coupleId: profile.id,
    });
    expect(request.mock.calls.map(([, init]) => init?.method)).toEqual(['GET']);
    expect(clerkClient).not.toHaveBeenCalled();
  });

  it('returns the same saved profile on a retry after losing the insert response', async () => {
    request.mockRejectedValueOnce(new Error('connection lost'));
    expect(await submit()).toMatchObject({ success: false, formData: fields });
    expect(clerkClient).not.toHaveBeenCalled();

    const retry = await submit({ firstName: 'Different' });
    expect(retry).toMatchObject({ success: true, coupleId: profile.id });
    expect(request.mock.calls.map(([, init]) => init?.method)).toEqual([
      'POST',
      'POST',
      'GET',
    ]);
    expect(updateUserMetadata).toHaveBeenCalledOnce();
  });

  it.each([403, 409])(
    'does not treat a database error (%s) as a duplicate profile',
    async (status) => {
      request.mockResolvedValueOnce(
        Response.json({ message: 'private', code: '23505' }, { status })
      );
      const result = await submit();
      expect(result).toMatchObject({ success: false, formData: fields });
      expect(result.message).toMatch(/try again/i);
      expect(result.message).not.toContain('private');
      expect(clerkClient).not.toHaveBeenCalled();
    }
  );

  it.each([
    ['missing', []],
    ['multiple', [profile, profile]],
    ['wrong owner', [{ ...profile, clerk_id: 'user_b' }]],
    ['invalid', [{ ...profile, total_moments_completed: -1 }]],
  ] as const)(
    'refuses to mark a %s profile complete even with forged previous state',
    async (_, rows) => {
      request.mockResolvedValueOnce(Response.json(rows));
      const result = await completeOnboarding(
        { success: true, coupleId: profile.id, message: '' },
        form({ intent: 'resume', ...fields })
      );
      expect(result).toMatchObject({
        success: false,
        resume: true,
        coupleId: '',
      });
      expect(request.mock.calls.map(([, init]) => init?.method)).toEqual([
        'GET',
      ]);
      expect(clerkClient).not.toHaveBeenCalled();
    }
  );

  it('requires a verified read after the insert, and can resume after a read failure', async () => {
    request
      .mockResolvedValueOnce(new Response(null, { status: 201 }))
      .mockResolvedValueOnce(
        Response.json({ message: 'private' }, { status: 403 })
      );
    expect(await submit()).toMatchObject({ success: false, formData: fields });
    expect(clerkClient).not.toHaveBeenCalled();
    expect(await resume()).toMatchObject({
      success: true,
      coupleId: profile.id,
    });
    expect(request.mock.calls.map(([, init]) => init?.method)).toEqual([
      'POST',
      'GET',
      'GET',
    ]);
  });

  it.each(['client', 'metadata'])(
    'recovers after a Clerk %s failure with only a profile read',
    async (step) => {
      const failure = new Error('private');
      if (step === 'client') clerkClient.mockRejectedValueOnce(failure);
      else updateUserMetadata.mockRejectedValueOnce(failure);
      const result = await submit();
      expect(result).toMatchObject({ success: false, resume: true });
      expect(result.message).toMatch(/saved.*try again/i);
      expect(result.message).not.toContain('private');
      expect(await resume()).toMatchObject({
        success: true,
        coupleId: profile.id,
      });
      expect(request.mock.calls.map(([, init]) => init?.method)).toEqual([
        'POST',
        'GET',
        'GET',
      ]);
      expect(updateUserMetadata).toHaveBeenLastCalledWith(userId, {
        publicMetadata: { onboardingComplete: true },
      });
    }
  );
});
