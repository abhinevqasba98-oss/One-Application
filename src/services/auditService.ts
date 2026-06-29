import type { AuditLog } from '@/types';
import { STATIC_AUDIT_LOGS } from '@/constants/staticData';

export function getAllAuditLogs(): AuditLog[] {
  return [...STATIC_AUDIT_LOGS];
}

export const auditService = {
  getAll: getAllAuditLogs,
};
