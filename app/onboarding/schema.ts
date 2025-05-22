import { z } from 'zod/v4';

export const onboardingSchema = z.object({
  relationshipStartDate: z.string().nonempty({
    error: 'A relationship start date is required.',
  }),
});

export type OnboardingData = z.infer<typeof onboardingSchema>;

export type FormState = {
  success: boolean;
  message: string;
  profileId: string | null;
  formData?: {
    relationshipStartDate: string;
  };
};
