import type { Application, ApplicationFormData } from '@/types';
import { STATIC_APPLICATIONS } from '@/constants/staticData';
import { normalizeCategory } from '@/utils/categories';

let applications = [...STATIC_APPLICATIONS];

export function getAllApplications(): Application[] {
  return [...applications];
}

export function createApplication(data: ApplicationFormData): Application {
  const category = normalizeCategory(data.category);
  if (!category) {
    throw new Error('Category is required');
  }
  const newApp: Application = { id: crypto.randomUUID(), ...data, category };
  applications = [newApp, ...applications];
  return newApp;
}

export function updateApplication(id: string, data: Partial<ApplicationFormData>): Application {
  const index = applications.findIndex((app) => app.id === id);
  if (index === -1) {
    throw new Error('Application not found');
  }

  const category =
    data.category !== undefined ? normalizeCategory(data.category) : applications[index].category;
  if (!category) {
    throw new Error('Category is required');
  }

  applications[index] = { ...applications[index], ...data, category };
  return applications[index];
}

export function removeApplication(id: string): void {
  applications = applications.filter((app) => app.id !== id);
}

export function removeManyApplications(ids: string[]): void {
  const idSet = new Set(ids);
  applications = applications.filter((app) => !idSet.has(app.id));
}

export const applicationService = {
  getAll: getAllApplications,
  create: createApplication,
  update: updateApplication,
  remove: removeApplication,
  removeMany: removeManyApplications,
};
