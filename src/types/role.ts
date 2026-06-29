import type { Role } from './common';

export type PermissionAction = 'VIEW' | 'CREATE' | 'EDIT' | 'DELETE' | 'MANAGE';

export interface Permission {
  id: string;
  module: string;
  actions: PermissionAction[];
}

export interface RoleDefinition {
  id: string;
  key: Role;
  name: string;
  description?: string;
  permissions: Permission[];
}
