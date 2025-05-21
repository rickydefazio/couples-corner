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
      relationshipId: null,
    };

  try {
    // Parse and validate the form data

    const hasChildrenValue = formData.get('hasChildren') as string;
    const hasChildren =
      hasChildrenValue === null ? undefined : hasChildrenValue === 'true';

    const validationData = {
      startDate: formData.get('startDate') as string,
      relationshipStatus: formData.get('relationshipStatus') as string,
      hasChildren: hasChildren as boolean,
      sharedActivities: formData.getAll('sharedActivities') as string[],
    };

    // Validate with the schema
    const result = onboardingSchema.safeParse(validationData);

    if (!result.success) {
      return {
        success: false,
        message: result.error.issues[0].message,
        relationshipId: null,
        formData: {
          startDate: validationData.startDate,
          relationshipStatus: validationData.relationshipStatus,
          hasChildren: validationData.hasChildren,
          sharedActivities: validationData.sharedActivities,
        },
      };
    }

    const validatedData = result.data;

    const supabase = await createServerSupabaseClient();

    const { data: relationship, error } = await supabase
      .from('relationships')
      .insert({
        clerk_id: userId,
        start_date: validatedData.startDate,
        relationship_status: validatedData.relationshipStatus,
        has_children: validatedData.hasChildren,
        shared_activities: validatedData.sharedActivities,
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return {
        success: false,
        message: 'Error creating relationship',
        relationshipId: null,
      };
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
    console.error('error', e);
    return {
      success: false,
      message: 'Error Updating User Metadata',
      relationshipId: null,
    };
  }
}
