export const ROLES = {
  QA_MANAGER: 'QA_MANAGER',
  ADMIN: 'ADMIN',
  STAFF: 'STAFF',
  QA_COOR: 'QA_COOR',
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];
