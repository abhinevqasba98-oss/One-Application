import type { Role } from '@/types';
import { getPermissionsForRole } from '@/services/permissionService';
import type { Permission } from '@/constants/permissions';

export const hasPermission = (role: Role | undefined, permission: Permission): boolean => {
  if (!role) return false;
  return getPermissionsForRole(role).includes(permission);
};

export const getFullName = (firstName: string, lastName: string) =>
  `${firstName} ${lastName}`.trim();
