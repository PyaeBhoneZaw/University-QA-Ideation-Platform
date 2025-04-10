import { z } from 'zod';

const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).*$/;

const passwordSchema = z
  .string({ required_error: 'Password is required' })
  .min(6, 'Password must have at least 6 characters')
  .max(16, 'Password must have at most 16 characters');

export const loginSchema = z.object({
  email: z
    .string({ required_error: 'Email is required' })
    .email('Invalid Email'),
  password: passwordSchema,
  // .refine(
  //   (password) => strongPasswordRegex.test(password),
  //   'Password must include at least one uppercase letter, one lowercase letter, one number, and one special character.',
  // ),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const updatePasswordSchema = z
  .object({
    oldPassword: passwordSchema,
    newPassword: passwordSchema,
    confirmPassword: passwordSchema,
  })
  .refine(
    (data) => data.newPassword === data.confirmPassword,
    'Passwords do not match',
  );

export type UpdatePasswordSchema = z.infer<typeof updatePasswordSchema>;
