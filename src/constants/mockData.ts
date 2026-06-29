import type { Application, Role } from '@/types';
import { STATIC_APPLICATIONS } from '@/constants/staticData';

export const MOCK_APPLICATIONS: Application[] = STATIC_APPLICATIONS;

export { DEFAULT_CATEGORIES, getApplicationCategories, getCategoryFilterOptions } from '@/utils/categories';

export const filterApplicationsByRole = (apps: Application[], role: Role) =>
  apps.filter((app) => app.isActive && app.allowedRoles.includes(role));
