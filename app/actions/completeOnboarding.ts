'use server';

import { safeSubscribeToKit } from '@/lib/kit/safeSubscribeToKit';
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

  if (!userId) {
    console.warn('No Logged In User');
    return {
      success: false,
      message: 'No Logged In User',
      profileId: null,
    };
  }

  try {
    // Parse and validate the form data
    const validationData = {
      relationshipStartDate: formData.get('relationshipStartDate') as string,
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

    // TODO: Uncomment this when we want to include Kit subscriptions
    if (false) {
      // Get the user data for Kit subscription
      const user = await client.users.getUser(userId);

      // Subscribe to Kit newsletter (safe - won't break onboarding if it fails)
      const kitResult = await safeSubscribeToKit({
        email_address: user.emailAddresses[0].emailAddress,
      });

      if (kitResult.success) {
        console.log(
          '✅ Successfully subscribed user to Kit newsletter:',
          kitResult.data?.subscriber.id
        );
      } else {
        console.warn(
          '⚠️ Kit newsletter subscription failed (continuing onboarding):',
          kitResult.error
        );
      }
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
