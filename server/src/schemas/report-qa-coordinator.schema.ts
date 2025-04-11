import { z } from 'zod';

export const getQACoordinatorReportsSchema = z.object({
    // Add pagination parameters
  page: z.number().int().positive().default(1).optional(),
  perPage: z.number().int().positive().max(100).default(8).optional(),

});

export type GetQACoordinatorReportsSchema = z.infer<typeof getQACoordinatorReportsSchema>;

