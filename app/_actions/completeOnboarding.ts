'use server';

import { z } from 'zod/v4';

import { safeSubscribeToKit } from '@/lib/kit/safeSubscribeToKit';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth, clerkClient } from '@clerk/nextjs/server';

const onboardingSchema = z.object({
  relationshipStartDate: z.string().nonempty({
    error: 'A relationship start date is required.',
  }),
  firstName: z.string().nonempty({
    error: 'Please enter your first name.',
  }),
  partnerFirstName: z.string().nonempty({
    error: "Please enter your partner's first name.",
  }),
});

export type OnboardingFormState = {
  success: boolean;
  message: string;
  coupleId: string;
  formData?: {
    relationshipStartDate: string;
    firstName: string;
    partnerFirstName: string;
  };
};

export async function completeOnboarding(
  prevState: OnboardingFormState,
  formData: FormData
): Promise<OnboardingFormState> {
  const client = await clerkClient();
  const { userId } = await auth();

  if (!userId) {
    console.warn('No Logged In User');
    return {
      success: false,
      message: 'No Logged In User',
      coupleId: '',
    };
  }

  try {
    // Parse and validate the form data
    const validationData = {
      relationshipStartDate: formData.get('relationshipStartDate') as string,
      firstName: formData.get('firstName') as string,
      partnerFirstName: formData.get('partnerFirstName') as string,
    };

    // Validate with the schema
    const result = onboardingSchema.safeParse(validationData);

    if (!result.success) {
      return {
        success: false,
        message: result.error.issues[0].message,
        coupleId: '',
        formData: {
          relationshipStartDate: validationData.relationshipStartDate,
          firstName: validationData.firstName,
          partnerFirstName: validationData.partnerFirstName,
        },
      };
    }

    const validatedData = result.data;

    const supabase = await createServerSupabaseClient();

    const { data: couple, error } = await supabase
      .from('couples')
      .insert({
        clerk_id: userId,
        relationship_start_date: validatedData.relationshipStartDate,
        couple_name: `${validatedData.firstName} & ${validatedData.partnerFirstName}`,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return {
        success: false,
        message: 'Error creating couple',
        coupleId: '',
      };
    }

    // TODO: Uncomment this when we want to include Kit subscriptions
    if (false) {
      // Get the user data for Kit subscription
      const user = await client.users.getUser(userId!);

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

    await client.users.updateUserMetadata(userId, {
      publicMetadata: {
        onboardingComplete: true,
      },
    });

    return {
      success: true,
      message: 'Onboarding completed successfully',
      coupleId: couple.id,
    };
  } catch (e) {
    console.error('error', e);
    return {
      success: false,
      message: 'Error Updating User Metadata',
      coupleId: '',
    };
  }
}
