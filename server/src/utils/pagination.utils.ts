import { z } from 'zod';

export const paginationSchema = z.object({
  page: z.number().int().positive().default(1).catch(1),
  limit: z.number().int().positive().default(20).catch(20),
});

export type PaginationSchema = z.infer<typeof paginationSchema>;

export function transformPaginationSchema<T extends Record<string, unknown>>({
  page,
  limit,
  ...rest
}: { page: number; limit: number } & T): T & {
  offset: number;
  page: number;
  limit: number;
} {
  // @ts-expect-error - it works anyway
  return {
    ...rest,
    page,
    limit,
    offset: (page - 1) * limit,
  };
}
