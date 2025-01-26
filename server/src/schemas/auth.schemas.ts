import { z } from 'zod';

const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).*$/;

export const loginSchema = z.object({
  username: z.string().min(2, 'Username must have at least 2 characters'),
  password: z
    .string()
    .min(6, 'Password must have at least 6 characters')
    .max(16, 'Password must have at most 16 characters')
    .refine(
      (password) => strongPasswordRegex.test(password),
      'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character.',
    ),
});

export type LoginSchema = z.infer<typeof loginSchema>;
