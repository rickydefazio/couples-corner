'use server';

import { CoupleContextData } from '@/contexts/CoupleContext';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { auth } from '@clerk/nextjs/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod/v4';

const completeMomentSchema = z.object({
  rating: z.coerce
    .number()
    .min(1, {
      message: 'Please provide a rating between 1 and 5',
    })
    .max(5, {
      message: 'Rating must be between 1 and 5',
    }),
  feedback: z.string().optional(),
});

export type CompleteMomentFormState = {
  success: boolean;
  message: string;
  formData?: {
    rating: number;
    feedback: string;
  };
};

export async function completeMoment(
  coupleContext: CoupleContextData,
  momentId: string,
  prevState: CompleteMomentFormState,
  formData: FormData
): Promise<CompleteMomentFormState> {
  console.log('completeMoment fired');

  const { userId } = await auth();

  if (!userId) {
    console.warn('No Logged In User');
    return {
      success: false,
      message: 'No Logged In User',
    };
  }

  try {
    const validationData = {
      rating: formData.get('rating') as string,
      feedback: (formData.get('feedback') as string) || '',
    };

    const result = completeMomentSchema.safeParse(validationData);

    if (!result.success) {
      console.log('Validation failed:', result.error.issues);
      return {
        success: false,
        message: result.error.issues[0].message,
        formData: {
          rating: parseInt(validationData.rating),
          feedback: validationData.feedback,
        },
      };
    }

    const { rating, feedback } = result.data;
    const supabase = await createServerSupabaseClient();

    const { data: existingEntry } = await supabase
      .from('moment_history')
      .select('times_completed')
      .eq('couple_id', coupleContext.id)
      .eq('moment_id', momentId)
      .single();

    const newTimesCompleted = existingEntry
      ? existingEntry.times_completed + 1
      : 1;

    // If the entry exists, update it. If it doesn't, create it.
    const { data: momentHistory, error } = await supabase
      .from('moment_history')
      .upsert(
        {
          couple_id: coupleContext.id,
          moment_id: momentId,
          rating: rating,
          feedback: feedback,
          times_completed: newTimesCompleted,
        },
        {
          onConflict: 'couple_id, moment_id',
        }
      )
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return {
        success: false,
        message: 'Error saving moment history.',
      };
    }

    // Keep total moments completed in sync
    const { error: updatedCoupleError } = await supabase
      .from('couples')
      .update({
        total_moments_completed: coupleContext.totalMomentsCompleted + 1,
      })
      .eq('id', coupleContext.id)
      .single();

    if (updatedCoupleError) {
      console.error('Supabase error:', updatedCoupleError);
      return {
        success: false,
        message: 'Error updating couple total moments completed.',
      };
    }

    revalidatePath('/dashboard');
  } catch (error) {
    console.error('Error completing moment:', error);
    return {
      success: false,
      message: 'An unexpected error occurred.',
    };
  }

  redirect('/dashboard');
}
