'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth } from '@clerk/nextjs/server';

const REQUESTED_COUPLE_FIELDS =
  'id, relationship_start_date, has_core_collection_access, couple_name, current_streak, longest_streak, last_completed_at';

export async function getCouple() {
  const { userId } = await auth();

  if (!userId) return null;

  try {
    const supabase = await createServerSupabaseClient();

    const { data: couple, error } = await supabase
      .from('couples')
      .select(REQUESTED_COUPLE_FIELDS)
      .eq('clerk_id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching couple:', error);
      return null;
    }

    return couple;
  } catch (error) {
    console.error('Failed to fetch couple:', error);
    return null;
  }
}
