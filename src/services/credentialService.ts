import type { Credential, CredentialFormData } from '@/types';
import { STATIC_CREDENTIALS } from '@/constants/staticData';

let credentials = [...STATIC_CREDENTIALS];

export function getAllCredentials(): Credential[] {
  return [...credentials];
}

export function createCredential(data: CredentialFormData): Credential {
  const now = new Date().toISOString();
  const newCredential: Credential = {
    id: crypto.randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };
  credentials = [newCredential, ...credentials];
  return newCredential;
}

export function updateCredential(id: string, data: Partial<CredentialFormData>): Credential {
  const index = credentials.findIndex((item) => item.id === id);
  if (index === -1) {
    throw new Error('Credential not found');
  }
  credentials[index] = {
    ...credentials[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };
  return credentials[index];
}

export function removeCredential(id: string): void {
  credentials = credentials.filter((item) => item.id !== id);
}

export const credentialService = {
  getAll: getAllCredentials,
  create: createCredential,
  update: updateCredential,
  remove: removeCredential,
};
