'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { FormState, onboardingSchema } from '../onboarding/schema';

export async function completeOnboarding(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const client = await clerkClient();
  const { userId } = await auth();

  if (!userId)
    return {
      success: false,
      message: 'No Logged In User',
      profileId: null,
    };

  try {
    // Parse and validate the form data
    const validationData = {
      relationshipStartDate: formData.get('relationshipStartDate') as string,
      relationshipStatus: formData.get('relationshipStatus') as string,
    };

    // Validate with the schema
    const result = onboardingSchema.safeParse(validationData);

    if (!result.success) {
      return {
        success: false,
        message: result.error.issues[0].message,
        profileId: null,
        formData: {
          relationshipStartDate: validationData.relationshipStartDate,
          relationshipStatus: validationData.relationshipStatus,
        },
      };
    }

    const validatedData = result.data;

    const supabase = await createServerSupabaseClient();

    const { data: profile, error } = await supabase
      .from('profiles')
      .insert({
        clerk_id: userId,
        relationship_start_date: validatedData.relationshipStartDate,
        relationship_status: validatedData.relationshipStatus,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return {
        success: false,
        message: 'Error creating profile',
        profileId: null,
      };
    }

    await client.users.updateUser(userId, {
      publicMetadata: {
        onboardingComplete: true,
      },
    });

    // Revalidate cache at root level to ensure the profile data is updated
    revalidatePath('/', 'layout');

    return {
      success: true,
      message: 'Onboarding completed successfully',
      profileId: profile.id,
    };
  } catch (e) {
    console.error('error', e);
    return {
      success: false,
      message: 'Error Updating User Metadata',
      profileId: null,
    };
  }
}
