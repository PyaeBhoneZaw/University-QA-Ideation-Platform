import { Role } from '../constants/role.constants';
import { User } from '../entities/user.entity';

export type Action = 'create' | 'read' | 'update' | 'delete' | '*';
export type Resource = 'teacher' | 'student';

export type Permission = `${Resource}:${Action}`;

export const rules: Record<Role, Permission[]> = {
  ADMIN: ['student:*', 'teacher:*'],
  STUDENT: [],
  TEACHER: ['student:read'],
};

export function can(
  user: User,
  permissions: Permission | Permission[],
): boolean {
  const _permissions = Array.isArray(permissions) ? permissions : [permissions];
  const userPermissions = rules[user.role];
  return userPermissions ?
      _permissions.some((permission) => userPermissions.includes(permission))
    : false;
}
