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

export const getIdeasSchema = paginationSchema
  .merge(
    z.object({
      isAnonymous: z.preprocess(
        (value) => value === 'true',
        z.boolean().optional(),
      ),
      noComments: z.preprocess(
        (value) => value === 'true',
        z.boolean().optional(),
      ),
      categoryIds: z.preprocess(
        (value) =>
          typeof value === 'string' ? JSON.parse(value).map(Number) : undefined,
        z.array(z.number()).optional(),
      ),
      orderStrategy: z
        .enum(['mostComments', 'mostRecent', 'popular', 'mostViewed'])
        .default('mostRecent')
        .optional(),
      departmentId: z.coerce.number().optional(), 
    }),
  )
  .transform(transformPaginationSchema);

export type GetIdeasSchema = z.infer<typeof getIdeasSchema>;

export const updateIdeaSchema = createIdeaSchema;

export type UpdateIdeaSchema = z.infer<typeof updateIdeaSchema>;
