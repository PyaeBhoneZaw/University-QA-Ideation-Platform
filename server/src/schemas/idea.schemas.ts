import { z } from 'zod';
import {
  paginationSchema,
  transformPaginationSchema,
} from '../utils/pagination.utils';

export const createIdeaSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .min(1, 'Title is required'),
  description: z.string().optional(),
  isAnonymous: z.boolean().default(false),
  categoryIds: z.array(z.number({ required_error: 'Category is required' })),
  attachedFile: z.string().optional(),
});


export type CreateIdeaSchema = z.infer<typeof createIdeaSchema>;

export const getIdeasSchema = paginationSchema.transform(
  transformPaginationSchema,
);

export type GetIdeasSchema = z.infer<typeof getIdeasSchema>;

export const updateIdeaSchema = createIdeaSchema;

export type UpdateIdeaSchema = z.infer<typeof updateIdeaSchema>; 

