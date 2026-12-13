import { coreCollection } from '@/lib/data/coreCollection';
import { getMemories } from '@/lib/supabase/memories';
import { afterEach, expect, it, vi } from 'vitest';

const query = vi.hoisted(() => ({
  from: vi.fn().mockReturnThis(),
  select: vi.fn().mockReturnThis(),
  eq: vi.fn().mockReturnThis(),
  order: vi.fn().mockReturnThis(),
  single: vi.fn(),
}));

vi.mock('server-only', () => ({}));
vi.mock('@/lib/supabase/server', () => ({
  createServerSupabaseClient: async () => query,
}));

afterEach(() => vi.restoreAllMocks());

it('loads only the signed-in profile’s history and maps known moments in first-capture order', async () => {
  const [older, newer] = coreCollection;
  query.single.mockResolvedValueOnce({
    data: {
      moment_history: [
        { moment_id: newer.id, times_completed: 3 },
        { moment_id: 'retired', times_completed: 1 },
        { moment_id: older.id, times_completed: 1 },
      ],
    },
    error: null,
  });

  expect(await getMemories('user_a')).toEqual([
    {
      title: newer.title,
      image: newer.image,
      href: '/browse/core/global-tasting-tour',
      count: 3,
    },
    {
      title: older.title,
      image: older.image,
      href: '/browse/core/sunset-adventure',
      count: 1,
    },
  ]);
  expect(query.from).toHaveBeenCalledWith('couples');
  expect(query.eq).toHaveBeenCalledWith('clerk_id', 'user_a');
  expect(query.order).toHaveBeenCalledWith('created_at', {
    referencedTable: 'moment_history',
    ascending: false,
  });
});

it('distinguishes an empty collection from an unavailable one', async () => {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  query.single.mockResolvedValueOnce({
    data: { moment_history: [] },
    error: null,
  });
  expect(await getMemories('user_b')).toEqual([]);
  query.single.mockResolvedValueOnce({
    data: null,
    error: { message: 'Failed' },
  });
  expect(await getMemories('user_b')).toBeNull();
});
