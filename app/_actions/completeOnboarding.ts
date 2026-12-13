'use server';

import { getOrCreateOnboardingProfileId } from '@/lib/supabase/onboarding';
import { auth, clerkClient } from '@clerk/nextjs/server';
import { TZDate } from '@date-fns/tz';
import { format, subYears } from 'date-fns';
import { z } from 'zod';

const name = (error: string) =>
  z
    .string()
    .min(1, error)
    .transform(
      (value) => value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
    );

const onboardingSchema = z.object({
  firstName: name('Please enter your first name.'),
  partnerFirstName: name("Please enter your partner's first name."),
  relationshipStartDate: z.iso.date('Enter a valid relationship start date.'),
});

export type OnboardingFormState = {
  success: boolean;
  message: string;
  coupleId: string;
  formData?: z.input<typeof onboardingSchema>;
  resume?: boolean;
};

function readText(data: FormData, key: string) {
  const value = data.get(key);
  return typeof value === 'string' ? value : '';
}

function validateDate(date: string, zone: FormDataEntryValue | null) {
  // Match the browser's local calendar, but take the time from the server.
  const timeZone = zone ?? 'UTC';
  const invalidZone = 'Check your device time zone and try again.';
  if (typeof timeZone !== 'string' || !/^[A-Za-z]/.test(timeZone)) {
    return invalidZone;
  }

  try {
    const zoneName = new Intl.DateTimeFormat('en', {
      timeZone,
    }).resolvedOptions().timeZone;
    const now = TZDate.tz(zoneName);
    if (date > format(now, 'yyyy-MM-dd')) {
      return 'Choose today or an earlier relationship start date.';
    }
    if (date < format(subYears(now, 100), 'yyyy-MM-dd')) {
      return 'Choose a relationship start date within the last 100 years.';
    }
  } catch {
    return invalidZone;
  }
}

export async function completeOnboarding(
  _previous: OnboardingFormState,
  formData: FormData
): Promise<OnboardingFormState> {
  const resume = formData.get('intent') === 'resume';
  const fields = {
    firstName: readText(formData, 'firstName').trim(),
    partnerFirstName: readText(formData, 'partnerFirstName').trim(),
    relationshipStartDate: readText(formData, 'relationshipStartDate'),
  };
  const failure = (message: string): OnboardingFormState => ({
    success: false,
    message,
    coupleId: '',
    ...(resume ? { resume: true } : { formData: fields }),
  });

  let session;
  try {
    session = await auth();
  } catch {
    return failure('We couldn’t check your session. Please try again.');
  }
  const { userId, sessionClaims } = session;
  if (!userId) return failure('Please sign in again to finish setup.');

  const completed = sessionClaims?.metadata?.onboardingComplete === true;
  let details;
  if (!resume && !completed) {
    const result = onboardingSchema.safeParse(fields);
    if (!result.success) return failure(result.error.issues[0].message);
    const { firstName, partnerFirstName, relationshipStartDate } = result.data;
    const dateError = validateDate(
      relationshipStartDate,
      formData.get('timeZone')
    );
    if (dateError) return failure(dateError);
    details = {
      couple_name: `${firstName} & ${partnerFirstName}`,
      relationship_start_date: relationshipStartDate,
    };
  }

  let coupleId;
  try {
    coupleId = await getOrCreateOnboardingProfileId(userId, details);
  } catch {
    return failure(
      'We couldn’t confirm your profile. Try again or reload the page to check what was saved.'
    );
  }
  if (!coupleId) {
    return failure(
      'We couldn’t find your profile. Reload this page to restart setup.'
    );
  }

  if (!completed) {
    try {
      const client = await clerkClient();
      await client.users.updateUserMetadata(userId, {
        publicMetadata: { onboardingComplete: true },
      });
    } catch {
      return {
        success: false,
        message: 'Your profile is saved. Try again to finish setup.',
        coupleId: '',
        resume: true,
      };
    }
  }

  return {
    success: true,
    message: 'Onboarding completed successfully',
    coupleId,
  };
}
