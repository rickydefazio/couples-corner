'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth } from '@clerk/nextjs/server';

const REQUESTED_PROFILE_FIELDS =
  'id, relationship_start_date, has_library_access, relationship_status';

export async function getProfile() {
  const { userId } = await auth();

  if (!userId) return null;

  try {
    const supabase = await createServerSupabaseClient();

    const { data: profile, error } = await supabase
      .from('profiles')
      .select(REQUESTED_PROFILE_FIELDS)
      .eq('clerk_id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching profile:', error);
      return null;
    }

    return profile;
  } catch (error) {
    console.error('Failed to fetch profile:', error);
    return null;
  }
}
