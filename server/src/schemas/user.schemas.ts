import { z } from 'zod';
import { ROLES } from '../constants/role.constants';

export const createUserSchema = z.object({
  name: z.string().min(2, 'Name must have at least 2 characters'),
  role: z.nativeEnum(ROLES, {
    required_error: 'Role must be selected',
    invalid_type_error: 'Invalid Role',
  }),
});

export type CreateUserSchema = z.infer<typeof createUserSchema>;
