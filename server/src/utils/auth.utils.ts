import { Role } from '../constants/role.constants';
import { compare, hash } from 'bcrypt';
import crypto from 'crypto';
import type { User } from '@prisma/client';

export type Action = 'create' | 'read' | 'update' | 'delete' | '*';
export type Resource =
  | 'staff'
  | 'department'
  | 'idea'
  | 'comment'
  | 'vote'
  | 'all';

export type Permission =
  | 'department:create'
  | 'department:update'
  | 'department:delete'
  | 'department:read'
  | 'department:*'
  | 'category:create'
  | 'category:update'
  | 'category:delete'
  | 'category:read'
  | 'category:*'
  | `${Resource}:${Action}`;

export const rules: Record<Role, Permission[]> = {
  QA_MANAGER: ['all:*'],
  ADMIN: ['all:*'],
  STAFF: ['idea:create', 'idea:read', 'idea:update'],
  QA_COOR: ['staff:read', 'idea:read', 'idea:delete'],
};

export function can(
  user: User,
  permissions: Permission | Permission[],
): boolean {
  const _permissions = Array.isArray(permissions) ? permissions : [permissions];
  const userPermissions = rules[user.role as Role];
  if (!userPermissions) return false;

  return _permissions.some((permission) => {
    const [, action] = permission.split(':') as [Resource, Action];
    return (
      userPermissions.includes(permission) ||
      userPermissions.includes(`all:${action}`) ||
      userPermissions.includes('all:*')
    );
  });
}

const SALT_ROUNDS = 10;

export function comparePassword(hashedPassword: string, password: string) {
  return compare(password, hashedPassword);
}

export function hashPassword(password: string) {
  return hash(password, SALT_ROUNDS);
}

export function generateSessionToken() {
  const token = crypto.randomBytes(32).toString('hex');
  return token;
}
