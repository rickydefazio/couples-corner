import 'server-only';

import { DatabaseCoupleSchema } from '@/lib/models/couple';
import { createServerSupabaseClient } from '@/lib/supabase/server';

type ProfileDetails = {
  couple_name: string;
  relationship_start_date: string;
};

export async function getOrCreateOnboardingProfileId(
  userId: string,
  details?: ProfileDetails
) {
  const supabase = await createServerSupabaseClient();

  if (details) {
    // The unique Clerk ID decides concurrent submissions. Never merge a retry
    // into the winning profile, even when another tab submitted different data.
    const { error } = await supabase.from('couples').upsert(
      { ...details, clerk_id: userId },
      {
        onConflict: 'clerk_id',
        ignoreDuplicates: true,
      }
    );
    if (error) throw error;
  }

  // An ignored insert returns no row. Read in a fresh request so the winner
  // is visible, and require the same profile shape as the dashboard.
  const { data, error } = await supabase
    .from('couples')
    .select(
      'id, clerk_id, couple_name, relationship_start_date, total_moments_completed'
    )
    .eq('clerk_id', userId)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  if (data.clerk_id !== userId) throw new Error('Unexpected profile owner');
  return DatabaseCoupleSchema.parse(data).id;
}
