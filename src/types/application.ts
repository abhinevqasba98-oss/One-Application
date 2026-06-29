import type { Role } from './common';

export interface Application {
  id: string;
  name: string;
  logo?: string;
  description: string;
  url: string;
  category: string;
  isActive: boolean;
  allowedRoles: Role[];
}

export interface ApplicationFormData {
  name: string;
  logo?: string;
  description: string;
  url: string;
  category: string;
  isActive: boolean;
  allowedRoles: Role[];
}
