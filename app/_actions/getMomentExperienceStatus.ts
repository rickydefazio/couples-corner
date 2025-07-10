'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';

/**
 * Checks if a moment has been experienced by a couple.
 * @returns {boolean} True if the moment has been experienced, otherwise false.
 */
export async function getMomentExperienceStatus(
  coupleId: string,
  momentId: string
): Promise<boolean> {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: momentHistory, error } = await supabase
      .from('moment_history')
      .select('id')
      .eq('couple_id', coupleId)
      .eq('moment_id', momentId)
      .maybeSingle();

    // If there's an error, log it and return false as a fallback.
    if (error) {
      console.error('Failed to fetch moment history:', {
        coupleId,
        momentId,
        error: error.message,
      });
      return false;
    }

    return !!momentHistory;
  } catch (error) {
    // Catch potential errors from createServerSupabaseClient or other unexpected issues.
    console.error('Database operation failed while checking moment history:', {
      coupleId,
      momentId,
      error,
    });
    return false;
  }
}
