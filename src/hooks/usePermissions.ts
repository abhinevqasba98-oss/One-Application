import { useAppSelector } from '@/store/hooks';
import { hasPermission } from '@/utils/permissions';
import type { Permission } from '@/constants/permissions';

export const usePermissions = () => {
  const role = useAppSelector((state) => state.auth.user?.role);

  return {
    role,
    can: (permission: Permission) => hasPermission(role, permission),
  };
};
