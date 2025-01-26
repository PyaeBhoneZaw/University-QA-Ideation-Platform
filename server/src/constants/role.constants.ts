export const ROLES = {
  ADMIN: 'ADMIN',
  STUDENT: 'STUDENT',
  TEACHER: 'TEACHER',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
