'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import {
  CoupleData,
  DatabaseCoupleSchema,
  transformCoupleData,
} from '@/lib/types/couple';
import { auth } from '@clerk/nextjs/server';

const REQUESTED_COUPLE_FIELDS =
  'id, relationship_start_date, product_access, couple_name, current_streak, longest_streak, last_completed_at' as const;

/**
 * Fetches and validates couple data for the authenticated user
 * @returns Validated couple data in camelCase or null if not found/error
 */
export async function getCouple(): Promise<CoupleData | null> {
  const { userId, sessionClaims } = await auth();

  if (!userId) return null;

  if (!sessionClaims?.metadata?.onboardingComplete) return null;

  try {
    const supabase = await createServerSupabaseClient();

    const { data: couple, error } = await supabase
      .from('couples')
      .select(REQUESTED_COUPLE_FIELDS)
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
