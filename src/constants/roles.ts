import type { Role } from '@/types';

export const ROLES: Record<Role, string> = {
  USER: 'User',
  ADMIN: 'Admin',
  SUPER_ADMIN: 'Super Admin',
};

export const ROLE_OPTIONS: Role[] = ['USER', 'ADMIN', 'SUPER_ADMIN'];
