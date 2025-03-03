import { z } from 'zod';

export const termsAndConditionsSchema = z.object({
  content: z
    .string({ required_error: 'Content is required' })
    .min(1, 'Content is required'),
});

export type TermsAndConditionsSchema = z.infer<typeof termsAndConditionsSchema>;
