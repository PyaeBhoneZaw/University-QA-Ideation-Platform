import { z } from 'zod';

export const getAdminReportsSchema = z.object({});

export type GetAdminReportsSchema = z.infer<typeof getAdminReportsSchema>;
