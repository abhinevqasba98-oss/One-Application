import type { Role } from '@/types';
import type { Permission } from '@/constants/permissions';
import { ROLE_PERMISSIONS } from '@/constants/permissions';

export interface ModuleAccess {
  key: Permission;
  label: string;
  description: string;
  /** Shown in role picker — what the user can do in plain language */
  summary: string;
}

export const MODULE_ACCESS_LIST: ModuleAccess[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    description: 'Home page with apps, favorites, and quick stats',
    summary: 'View dashboard & launch apps',
  },
  {
    key: 'applications',
    label: 'Applications',
    description: 'Browse and launch assigned applications',
    summary: 'Access application catalog',
  },
  {
    key: 'credentials',
    label: 'Credential Store',
    description: 'Save and manage login credentials securely',
    summary: 'Manage credential vault',
  },
  {
    key: 'profile',
    label: 'Profile',
    description: 'Edit personal account details',
    summary: 'Update own profile',
  },
  {
    key: 'users',
    label: 'User Management',
    description: 'View and manage other portal users',
    summary: 'Manage team members',
  },
  {
    key: 'roles',
    label: 'Role Management',
    description: 'Configure what each role can access',
    summary: 'Control role permissions',
  },
  {
    key: 'audit',
    label: 'Audit Logs',
    description: 'Review login and system activity',
    summary: 'View audit history',
  },
  {
    key: 'settings',
    label: 'Settings',
    description: 'Portal-wide configuration (Super Admin)',
    summary: 'Change system settings',
  },
];

export const ROLE_META: Record<
  Role,
  { label: string; description: string; color: string; editable: boolean }
> = {
  USER: {
    label: 'User',
    description: 'Standard employee — uses apps and credentials assigned to them',
    color: '#0284c7',
    editable: true,
  },
  ADMIN: {
    label: 'Admin',
    description: 'Team lead — can manage users and help onboard people',
    color: '#4f46e5',
    editable: true,
  },
  SUPER_ADMIN: {
    label: 'Super Admin',
    description: 'Full control — roles, audit, settings, and everything else',
    color: '#7c3aed',
    editable: false,
  },
};

const clonePermissions = (): Record<Role, Permission[]> => ({
  USER: [...ROLE_PERMISSIONS.USER],
  ADMIN: [...ROLE_PERMISSIONS.ADMIN],
  SUPER_ADMIN: [...ROLE_PERMISSIONS.SUPER_ADMIN],
});

let rolePermissions = clonePermissions();

export function getAllRolePermissions(): Record<Role, Permission[]> {
  return {
    USER: [...rolePermissions.USER],
    ADMIN: [...rolePermissions.ADMIN],
    SUPER_ADMIN: [...rolePermissions.SUPER_ADMIN],
  };
}

export function getPermissionsForRole(role: Role): Permission[] {
  return [...rolePermissions[role]];
}

export function hasModuleAccess(role: Role, permission: Permission): boolean {
  return rolePermissions[role].includes(permission);
}

export function setPermissionsForRole(role: Role, permissions: Permission[]): Permission[] {
  if (role === 'SUPER_ADMIN') {
    throw new Error('Super Admin access cannot be changed');
  }

  const valid = permissions.filter((p) => MODULE_ACCESS_LIST.some((m) => m.key === p));
  rolePermissions[role] = valid;
  return [...rolePermissions[role]];
}

export function toggleModuleForRole(role: Role, permission: Permission, enabled: boolean): Permission[] {
  const current = new Set(rolePermissions[role]);

  if (enabled) {
    current.add(permission);
  } else {
    current.delete(permission);
  }

  return setPermissionsForRole(role, [...current]);
}

export function resetRolePermissions(): void {
  rolePermissions = clonePermissions();
}

export type RoleManageAccess = 'edit' | 'view' | 'hidden';

/** What the logged-in manager can do with each target role on Role Management. */
export function getRoleManageAccess(managerRole: Role, targetRole: Role): RoleManageAccess {
  if (managerRole === 'SUPER_ADMIN') {
    return targetRole === 'SUPER_ADMIN' ? 'view' : 'edit';
  }
  if (managerRole === 'ADMIN') {
    if (targetRole === 'SUPER_ADMIN') return 'hidden';
    if (targetRole === 'ADMIN') return 'view';
    return 'edit';
  }
  return 'hidden';
}

export function getVisibleManageRoles(managerRole: Role): Role[] {
  return (['USER', 'ADMIN', 'SUPER_ADMIN'] as Role[]).filter(
    (role) => getRoleManageAccess(managerRole, role) !== 'hidden',
  );
}

export function assertCanEditRole(managerRole: Role, targetRole: Role): void {
  if (getRoleManageAccess(managerRole, targetRole) !== 'edit') {
    throw new Error('You do not have permission to edit this role');
  }
}
