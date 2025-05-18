import { z } from 'zod';

export const onboardingSchema = z.object({
  startDate: z.string().nonempty({
    message: 'A relationship start date is required.',
  }),
  relationshipStatus: z.enum(['dating', 'engaged', 'married'], {
    errorMap: () => ({ message: 'A relationship status is required.' }),
  }),
  hasChildren: z.boolean({
    errorMap: () => ({ message: 'A response is required.' }),
  }),
  sharedActivities: z.array(z.string()).min(1, {
    message: 'Select at least one activity.',
  }),
});

export type OnboardingData = z.infer<typeof onboardingSchema>;

export type FormState = {
  success: boolean;
  message: string;
  relationshipId: string | null;
};

export function formatValidationErrors(error: z.ZodError) {
  return error.errors
    .map((err) => `${err.path.join('.')}: ${err.message}`)
    .join(', ');
}
