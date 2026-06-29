import type { RoleDefinition } from '@/types';
import type { Role } from '@/types';
import type { Permission } from '@/constants/permissions';
import { STATIC_ROLES } from '@/constants/staticData';
import {
  getAllRolePermissions,
  getPermissionsForRole,
  setPermissionsForRole,
  assertCanEditRole,
} from '@/services/permissionService';

let roles = [...STATIC_ROLES];

export function getAllRoles(): RoleDefinition[] {
  return [...roles];
}

export function getRoleAccessMap() {
  return getAllRolePermissions();
}

export function updateRoleAccess(role: Role, permissions: Permission[], managerRole: Role) {
  assertCanEditRole(managerRole, role);
  return setPermissionsForRole(role, permissions);
}

export function getRoleAccess(role: Role) {
  return getPermissionsForRole(role);
}

export const roleService = {
  getAll: getAllRoles,
  getAccessMap: getRoleAccessMap,
  updateAccess: updateRoleAccess,
  getAccess: getRoleAccess,
};
