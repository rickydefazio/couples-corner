'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';

export const completeOnboarding = async (startDate: string) => {
  const client = await clerkClient();

  const { userId } = await auth();

  if (!userId) return { success: false, message: 'No Logged In User' };

  try {
    const supabase = await createServerSupabaseClient();

    const { data: relationship, error } = await supabase
      .from('relationships')
      .insert({
        clerk_id: userId,
        start_date: startDate,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return { success: false, message: 'Error creating relationship' };
    }

    await client.users.updateUser(userId, {
      publicMetadata: {
        onboardingComplete: true,
      },
    });

    // Revalidate cache at root level to ensure the relationship data is updated
    revalidatePath('/', 'layout');

    return {
      success: true,
      message: 'Onboarding completed successfully',
      relationshipId: relationship.id,
    };
  } catch (e) {
    console.log('error', e);
    return { success: false, message: 'Error Updating User Metadata' };
  }
};
