import { z } from 'zod/v4';

export const onboardingSchema = z.object({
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

export type OnboardingData = z.infer<typeof onboardingSchema>;

export type FormState = {
  success: boolean;
  message: string;
  coupleId: string | null;
  formData?: {
    relationshipStartDate: string;
    firstName: string;
    partnerFirstName: string;
  };
};
