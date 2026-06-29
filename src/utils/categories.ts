import type { Application } from '@/types';

/** Suggested starting categories — users can add any custom category when creating apps. */
export const DEFAULT_CATEGORIES = [
  'Sales',
  'Operations',
  'HR',
  'Finance',
  'Support',
  'CMS',
  'Internal Tools',
];

export const normalizeCategory = (value: string) => value.trim().replace(/\s+/g, ' ');

export const getCategoryFilterOptions = (applications: Pick<Application, 'category'>[]): string[] => {
  const fromApps = applications
    .map((app) => normalizeCategory(app.category))
    .filter(Boolean);

  return [...new Set(fromApps)].sort((a, b) => a.localeCompare(b));
};

/** Categories for pickers — defaults plus any custom categories already in use. */
export const getApplicationCategories = (applications: Pick<Application, 'category'>[]): string[] => {
  const fromApps = applications
    .map((app) => normalizeCategory(app.category))
    .filter(Boolean);

  return [...new Set([...DEFAULT_CATEGORIES, ...fromApps])].sort((a, b) =>
    a.localeCompare(b),
  );
};
