import { z } from 'zod';

export const createDepartmentSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .min(1, 'Name is required'),
});

export type CreateDepartmentSchema = z.infer<typeof createDepartmentSchema>;
