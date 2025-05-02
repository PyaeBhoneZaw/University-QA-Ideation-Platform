import { z } from 'zod';
import { ROLES } from '../constants/role.constants';
import {
  paginationSchema,
  transformPaginationSchema,
} from '../utils/pagination.utils';
import { DEFAULT_PASSWORD } from '../constants/auth.constants';

export const createUserSchema = z.object({
  fullname: z.string().min(2, 'Name must have at least 2 characters'),
  role: z.enum([ROLES.STAFF, ROLES.QA_COOR, ROLES.QA_MANAGER], {
    required_error: 'Role must be selected',
    invalid_type_error: 'Invalid Role',
  }),
  email: z
    .string({ required_error: 'Email is required' })
    .email('Invalid Email'),
  phone: z.string().min(10, 'Phone number must have at least 10 characters'),
  departmentId: z.number({ required_error: 'Department is required' }),
  password: z
    .string()
    .min(6, 'Password must have at least 6 characters')
    .default(DEFAULT_PASSWORD),
});

export type CreateUserSchema = z.infer<typeof createUserSchema>;

export const editUserSchema = createUserSchema.omit({
  password: true,
});

export type EditUserSchema = z.infer<typeof editUserSchema>;

export const getUsersSchema = paginationSchema.transform(
  transformPaginationSchema,
);

export type GetUsersSchema = z.infer<typeof getUsersSchema>;

// Add this new schema for login updates
export const updateUserLoginSchema = z.object({
  isFirstLogin: z.boolean().optional(),
  lastLogin: z.date().optional(),
});
