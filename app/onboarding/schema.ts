import { z } from 'zod/v4';

export const onboardingSchema = z.object({
  startDate: z.string().nonempty({
    error: 'A relationship start date is required.',
  }),
  relationshipStatus: z.enum(
    ['dating', 'committed', 'engaged', 'married', 'life partners'],
    {
      error: 'A relationship status is required.',
    }
  ),
  hasChildren: z.boolean({ error: 'A response is required.' }),
  sharedActivities: z.array(z.string()).min(1, {
    error: 'Select at least one activity.',
  }),
});

export type OnboardingData = z.infer<typeof onboardingSchema>;

export type FormState = {
  success: boolean;
  message: string;
  relationshipId: string | null;
  formData?: {
    startDate: string;
    relationshipStatus: string;
    hasChildren: boolean;
    sharedActivities: string[];
  };
};
