import { Navigate } from 'react-router-dom';
import { usePermissions } from '@/hooks/usePermissions';
import type { Permission } from '@/constants/permissions';
import { ROUTES } from '@/constants/routes';

interface RoleRouteProps {
  permission: Permission;
  children: React.ReactNode;
}

const RoleRoute = ({ permission, children }: RoleRouteProps) => {
  const { can } = usePermissions();

  if (!can(permission)) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return children;
};

export default RoleRoute;
