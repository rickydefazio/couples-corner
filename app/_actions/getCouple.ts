'use server';

import { hasCompletedOnboarding } from '@/lib/auth';
import { DatabaseCoupleSchema, transformCoupleData } from '@/lib/models/couple';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth } from '@clerk/nextjs/server';

/**
 * Fetches and validates couple data for the authenticated user
 * @returns Validated couple data in camelCase
 */
export async function getCouple() {
  const { userId, sessionClaims } = await auth();

  // Fail-fast checks for authentication and onboarding
  if (!userId) {
    throw new Error('Authentication failed: No user ID found.');
  }

  if (!(await hasCompletedOnboarding(userId, sessionClaims))) {
    throw new Error('User has not completed onboarding.');
  }

  try {
    const supabase = await createServerSupabaseClient();

    const { data: couple, error } = await supabase
      .from('couples')
      .select('*')
      .eq('clerk_id', userId)
      .single();

    // Throw specific errors for cleaner debugging
    if (error) {
      throw new Error(`Supabase query failed: ${error.message}`);
    }

    if (!couple) {
      throw new Error(
        `Data integrity issue: No couple record found for user ${userId}.`
      );
    }

    const dbValidationResult = DatabaseCoupleSchema.safeParse(couple);
    if (!dbValidationResult.success) {
      throw new Error('Couple data validation failed.', {
        // Chains the original Zod error for better debugging
        cause: dbValidationResult.error,
      });
    }

    return transformCoupleData(dbValidationResult.data);
  } catch (error) {
    // Log the detailed error and throw a new, more generic error
    // to avoid leaking implementation details to the client boundary.
    // Chaining with `cause` preserves the original stack trace.
    console.error('Failed to get couple:', error);
    throw new Error('An unexpected error occurred while fetching user data.', {
      cause: error,
    });
  }
}
