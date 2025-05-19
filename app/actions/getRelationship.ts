'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth } from '@clerk/nextjs/server';

const REQUESTED_RELATIONSHIP_FIELDS =
  'id, start_date, relationship_status, has_children, shared_activities';

export async function getRelationship() {
  const { userId } = await auth();

  if (!userId) return null;

  try {
    const supabase = await createServerSupabaseClient();

    const { data: relationship, error } = await supabase
      .from('relationships')
      .select(REQUESTED_RELATIONSHIP_FIELDS)
      .eq('clerk_id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching relationship:', error);
      return null;
    }

    return relationship;
  } catch (error) {
    console.error('Failed to fetch relationship:', error);
    return null;
  }
}
