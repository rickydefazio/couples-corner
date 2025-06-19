'use server';

import { DatabaseCoupleSchema, transformCoupleData } from '@/lib/models/couple';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth } from '@clerk/nextjs/server';

/**
 * Fetches and validates couple data for the authenticated user
 * @returns Validated couple data in camelCase or null if not found/error
 */
export async function getCouple() {
  const { userId, sessionClaims } = await auth();

  if (!userId) {
    console.warn('No user exists');
    return null;
  }

  if (!sessionClaims?.metadata?.onboardingComplete) {
    console.warn('Onboarding not complete');
    return null;
  }

  try {
    const supabase = await createServerSupabaseClient();

    const { data: couple, error } = await supabase
      .from('couples')
      .select('*')
      .eq('clerk_id', userId)
      .single();

    if (error) {
      console.error('Error fetching couple:', error);
      return null;
    }

    // Validate database format first
    const dbValidationResult = DatabaseCoupleSchema.safeParse(couple);

    if (!dbValidationResult.success) {
      console.error('Database couple data validation failed:', {
        errors: dbValidationResult.error.issues,
        receivedData: couple,
      });
      return null;
    }

    // Transform to client format
    const transformedData = transformCoupleData(dbValidationResult.data);

    return transformedData;
  } catch (error) {
    console.error('Failed to fetch couple:', error);
    return null;
  }
}
