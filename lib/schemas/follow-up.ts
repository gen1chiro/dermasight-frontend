import { z } from 'zod';

export const followUpFormSchema = z.object({
  duration: z.string().min(1, "Please select an option"),
  changes: z.string().min(1, "Please select an option"),
  symptoms: z.string().min(1, "Please select an option"),
  history: z.string().min(1, "Please select an option"),
  sunExposure: z.string().min(1, "Please select an option"),
});

export type FollowUpFormValues = z.infer<typeof followUpFormSchema>;
export type FieldName = keyof FollowUpFormValues;