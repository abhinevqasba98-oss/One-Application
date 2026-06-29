import type { Role } from '@/types';

export type Permission =
  | 'dashboard'
  | 'applications'
  | 'credentials'
  | 'profile'
  | 'users'
  | 'roles'
  | 'audit'
  | 'settings';

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  USER: ['dashboard', 'applications', 'credentials', 'profile'],
  ADMIN: ['dashboard', 'applications', 'credentials', 'profile', 'users', 'roles'],
  SUPER_ADMIN: [
    'dashboard',
    'applications',
    'credentials',
    'profile',
    'users',
    'roles',
    'audit',
    'settings',
  ],
};

export const NAV_ITEMS: { label: string; path: string; permission: Permission; icon: string }[] = [
  { label: 'Dashboard', path: '/dashboard', permission: 'dashboard', icon: 'Dashboard' },
  { label: 'Applications', path: '/applications', permission: 'applications', icon: 'Apps' },
  { label: 'Credential Store', path: '/credentials', permission: 'credentials', icon: 'VpnKey' },
  { label: 'Profile', path: '/profile', permission: 'profile', icon: 'Person' },
  { label: 'User Management', path: '/users', permission: 'users', icon: 'People' },
  { label: 'Role Management', path: '/roles', permission: 'roles', icon: 'Security' },
  { label: 'Audit Logs', path: '/audit', permission: 'audit', icon: 'History' },
  { label: 'Settings', path: '/settings', permission: 'settings', icon: 'Settings' },
];
