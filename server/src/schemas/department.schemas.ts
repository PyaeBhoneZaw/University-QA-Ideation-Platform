import { z } from 'zod';
import {
  paginationSchema,
  transformPaginationSchema,
} from '../utils/pagination.utils';

export const createDepartmentSchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .min(1, 'Name is required'),
});

export type CreateDepartmentSchema = z.infer<typeof createDepartmentSchema>;

export const getDepartmentsSchema = paginationSchema.transform(
  transformPaginationSchema,
);

export type GetDepartmentsSchema = z.infer<typeof getDepartmentsSchema>;

export const updateDepartmentSchema = createDepartmentSchema;

export type UpdateDepartmentSchema = z.infer<typeof updateDepartmentSchema>;
