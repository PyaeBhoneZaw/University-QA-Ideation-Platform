import { z } from 'zod';
import {
  paginationSchema,
  transformPaginationSchema,
} from '../utils/pagination.utils';

export const createCategorySchema = z.object({
  name: z
    .string({ required_error: 'Name is required' })
    .min(1, 'Name is required'),
});

export type CreateCategorySchema = z.infer<typeof createCategorySchema>;

export const getCategoriesSchema = paginationSchema.transform(
  transformPaginationSchema,
);

export type GetCategoriesSchema = z.infer<typeof getCategoriesSchema>;

export const updateCategorySchema = createCategorySchema;

export type UpdateCategorySchema = z.infer<typeof updateCategorySchema>; 