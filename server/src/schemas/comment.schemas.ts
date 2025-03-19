import { z } from 'zod';
import {
  paginationSchema,
  transformPaginationSchema,
} from '../utils/pagination.utils';

export const createCommentSchema = z.object({
  content: z
    .string({ required_error: 'Content is required' })
    .nonempty('Content is required'),
  ideaId: z.coerce
    .number({ required_error: 'Idea ID is required' })
    .int('Idea ID must be an integer'),
  anonymous: z.boolean().default(false),
});

export type CreateCommentSchema = z.infer<typeof createCommentSchema>;

export const getCommentsSchema = paginationSchema
  .merge(
    z.object({
      ideaId: z.coerce
        .number({ required_error: 'Idea ID is required' })
        .int('Idea ID must be an integer')
        .optional(),
      sort: z.enum(['time']).default('time'),
      order: z.enum(['asc', 'desc']).default('desc'),
    }),
  )
  .transform(transformPaginationSchema);

export type GetCommentsSchema = z.infer<typeof getCommentsSchema>;

export const editCommentSchema = createCommentSchema.omit({ ideaId: true });

export type EditCommentSchema = z.infer<typeof editCommentSchema>;
