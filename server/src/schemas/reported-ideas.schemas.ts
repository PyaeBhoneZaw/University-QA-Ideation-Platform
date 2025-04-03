import { z } from 'zod';

export const reportIdeaSchema = z.object({
  ideaId: z.number({ required_error: 'Idea ID is required' }),
  reason: z.string().min(1, 'Reason is required'),
});

export type ReportIdeaSchema = z.infer<typeof reportIdeaSchema>;

export const updateReportedIdeaStatusSchema = z.object({
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED'], {
    required_error: 'Status is required',
  }),
});

export type UpdateReportedIdeaStatusSchema = z.infer<
  typeof updateReportedIdeaStatusSchema
>;
