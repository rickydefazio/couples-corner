import 'server-only';

import { collections } from '@/lib/data/collections';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export type Memory = {
  title: string;
  image: string;
  href: string;
  count: number;
};

const illustrations = new Map<string, Omit<Memory, 'count'>>();
for (const { name, data } of collections) {
  for (const { id, slug, title, image } of data) {
    illustrations.set(id, { title, image, href: `/browse/${name}/${slug}` });
  }
}

export async function getMemories(userId: string): Promise<Memory[] | null> {
  try {
    const supabase = await createServerSupabaseClient();
    // Repeats update the count, so created_at orders first captures only.
    const { data, error } = await supabase
      .from('couples')
      .select('moment_history(moment_id, times_completed)')
      .eq('clerk_id', userId)
      .order('created_at', {
        referencedTable: 'moment_history',
        ascending: false,
      })
      .single();

    if (error) throw error;

    const memories = data.moment_history.flatMap(
      ({ moment_id, times_completed }) => {
        const moment = illustrations.get(moment_id);
        if (
          !moment ||
          !Number.isSafeInteger(times_completed) ||
          times_completed < 1
        ) {
          return [];
        }

        return [{ ...moment, count: times_completed }];
      }
    );
    return data.moment_history.length && !memories.length ? null : memories;
  } catch {
    console.error('Failed to load dashboard memories.');
    return null;
  }
}
