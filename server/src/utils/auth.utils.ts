import { Role } from '../constants/role.constants';
import { compare, hash } from 'bcrypt';
import crypto from 'crypto';
import type { User } from '@prisma/client';

export type Action =
  | 'create'
  | 'read'
  | 'update'
  | 'delete'
  | 'download'
  | 'block'
  | 'disable'
  | '*';
export type Resource =
  | 'staff'
  | 'department'
  | 'idea'
  | 'comment'
  | 'vote'
  | 'category'
  | 'academicYear'
  | 'all'
  | 'manager-reports'
  | 'admin-reports'
  | 'reportedIdea'
  | 'qa-manager-reports'
  | 'qa-reports'
  | 'password';

export type Permission = `${Resource}:${Action}`;

export const rules: Record<Role, Permission[]> = {
  QA_MANAGER: [
    'category:create',
    'category:read',
    'category:update',
    'category:delete',
    'idea:read',
    'idea:download',
    'manager-reports:*',
    'reportedIdea:*',
    'department:read',
    'staff:read',
    'comment:read',
    'staff:block',
    'staff:disable',
    'qa-manager-reports:*',
    'academicYear:read',
  ],
  ADMIN: [
    'idea:read',
    'category:read',
    'staff:*',
    'academicYear:create',
    'academicYear:read',
    'academicYear:update',
    'department:*',
    'admin-reports:*',
    'password:*',
  ],
  STAFF: [
    'idea:create',
    'idea:read',
    'idea:update',
    'category:read',
    'vote:*',
    'comment:*',
    'academicYear:read',
    'reportedIdea:create',
    'department:read',
  ],
  QA_COOR: [
    'staff:read',
    'idea:read',
    'idea:delete',
    'category:read',
    'academicYear:read',
    'qa-reports:*',
    'department:read',
  ],
};

export function can(
  user: User,
  permissions: Permission | Permission[],
): boolean {
  const _permissions = Array.isArray(permissions) ? permissions : [permissions];
  const userPermissions = rules[user.role as Role];
  if (!userPermissions) return false;

  return _permissions.some((permission) => {
    const [resource, action] = permission.split(':') as [Resource, Action];
    return (
      userPermissions.includes(permission) ||
      userPermissions.includes(`all:${action}`) ||
      userPermissions.includes('all:*') ||
      userPermissions.includes(`${resource}:*`)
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
