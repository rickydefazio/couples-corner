'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth } from '@clerk/nextjs/server';

export async function getRelationship() {
  const { userId } = await auth();

  if (!userId) return null;

  try {
    const supabase = await createServerSupabaseClient();

    const { data: relationship, error } = await supabase
      .from('relationships')
      .select('id, start_date')
      .eq('clerk_id', userId)
      .maybeSingle();

    if (error) {
      console.error('Error fetching relationship:', error);
      return null;
    }

    if (!relationship) {
      console.error('No relationship found for user.');
      return null;
    }

    return relationship;
  } catch (error) {
    console.error('Failed to fetch relationship:', error);
    return null;
  }
}
