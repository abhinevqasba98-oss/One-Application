import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import EditIcon from '@mui/icons-material/Edit';
import PeopleIcon from '@mui/icons-material/People';
import LockIcon from '@mui/icons-material/Lock';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PageHeader from '@/components/common/PageHeader';
import RoleAccessMatrix from '@/components/roles/RoleAccessMatrix';
import EditRoleAccessDialog from '@/components/roles/EditRoleAccessDialog';
import {
  useGetRoleAccessQuery,
  useUpdateRoleAccessMutation,
} from '@/store/api/apiSlice';
import { getApiErrorMessage } from '@/store/api/syncHandler';
import { useAppDispatch } from '@/store/hooks';
import { showSnackbar } from '@/store/slices/uiSlice';
import {
  MODULE_ACCESS_LIST,
  ROLE_META,
  getRoleManageAccess,
  getVisibleManageRoles,
} from '@/services/permissionService';
import { usePermissions } from '@/hooks/usePermissions';
import type { Role } from '@/types';
import type { Permission } from '@/constants/permissions';
import { useNavigate } from 'react-router-dom';

const SUPER_ADMIN_GUIDE = [
  { step: '1', title: 'Pick a role', text: 'User, Admin, or Super Admin — each controls portal access.' },
  { step: '2', title: 'Turn areas on/off', text: 'Edit User or Admin access. Super Admin is always full access.' },
  { step: '3', title: 'Assign to people', text: 'Go to User Management and assign the role to each person.' },
];

const ADMIN_GUIDE = [
  { step: '1', title: 'Your Admin role', text: 'You can view Admin access but cannot change it.' },
  { step: '2', title: 'Edit User access', text: 'Use Edit access on the User role to control what employees see.' },
  { step: '3', title: 'Assign users', text: 'Go to User Management to assign the User role to team members.' },
];

const RolesPage = () => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { role: managerRole } = usePermissions();
  const isSuperAdmin = managerRole === 'SUPER_ADMIN';

  const { data: accessMap } = useGetRoleAccessQuery();
  const [updateRoleAccess, { isLoading: isSaving }] = useUpdateRoleAccessMutation();

  const [editRole, setEditRole] = useState<Role | null>(null);

  const visibleRoles = useMemo(
    () => (managerRole ? getVisibleManageRoles(managerRole) : []),
    [managerRole],
  );

  const guideSteps = isSuperAdmin ? SUPER_ADMIN_GUIDE : ADMIN_GUIDE;

  const map = useMemo(
    () =>
      accessMap ?? {
        USER: [],
        ADMIN: [],
        SUPER_ADMIN: [],
      },
    [accessMap],
  );

  const handleSaveAccess = (role: Role, permissions: Permission[]) => {
    if (!managerRole) return;

    updateRoleAccess({ role, permissions, managerRole })
      .unwrap()
      .then(() => {
        dispatch(showSnackbar({ message: `${ROLE_META[role].label} access updated`, severity: 'success' }));
        setEditRole(null);
      })
      .catch((err) => {
        dispatch(showSnackbar({ message: getApiErrorMessage(err), severity: 'error' }));
      });
  };

  if (!managerRole) return null;

  return (
    <Box>
      <PageHeader
        title="Role Management"
        subtitle={
          isSuperAdmin
            ? 'Manage access for User, Admin, and Super Admin roles'
            : 'View Admin access and edit what User role can see'
        }
        action={
          <Button variant="outlined" startIcon={<PeopleIcon />} onClick={() => navigate('/users')}>
            Assign roles to users
          </Button>
        }
      />

      <Card
        sx={{
          mb: 3,
          borderColor: (t) => alpha(t.palette.primary.main, 0.2),
          bgcolor: isLight ? alpha('#4f46e5', 0.04) : alpha('#6366f1', 0.08),
        }}
      >
        <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif', mb: 2 }}>
            How access works
          </Typography>
          <Grid container spacing={2}>
            {guideSteps.map((item) => (
              <Grid key={item.step} size={{ xs: 12, md: 4 }}>
                <Box sx={{ display: 'flex', gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      flexShrink: 0,
                      bgcolor: 'primary.main',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                    }}
                  >
                    {item.step}
                  </Box>
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.25 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {item.text}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif', mb: 2 }}>
        Access overview
      </Typography>
      <Box sx={{ mb: 4 }}>
        <RoleAccessMatrix accessMap={map} visibleRoles={visibleRoles} />
      </Box>

      <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif', mb: 2 }}>
        Manage roles
      </Typography>
      <Grid container spacing={2.5}>
        {visibleRoles.map((roleKey) => {
          const meta = ROLE_META[roleKey];
          const perms = map[roleKey] ?? [];
          const manageAccess = getRoleManageAccess(managerRole, roleKey);

          return (
            <Grid key={roleKey} size={{ xs: 12, md: isSuperAdmin ? 4 : 6 }}>
              <Card
                sx={{
                  height: '100%',
                  borderColor: alpha(meta.color, isLight ? 0.2 : 0.35),
                  borderTop: `3px solid ${meta.color}`,
                }}
              >
                <CardContent sx={{ p: 2.75 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 2.5,
                          bgcolor: alpha(meta.color, 0.12),
                          color: meta.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <SecurityIcon fontSize="small" />
                      </Box>
                      <Box>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif' }}>
                          {meta.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {perms.length} of {MODULE_ACCESS_LIST.length} areas
                        </Typography>
                      </Box>
                    </Box>
                    {manageAccess === 'view' && (
                      <Chip
                        icon={
                          roleKey === 'SUPER_ADMIN' ? (
                            <LockIcon sx={{ fontSize: '14px !important' }} />
                          ) : (
                            <VisibilityIcon sx={{ fontSize: '14px !important' }} />
                          )
                        }
                        label={roleKey === 'SUPER_ADMIN' ? 'Locked' : 'View only'}
                        size="small"
                        sx={{ fontWeight: 600, height: 24 }}
                      />
                    )}
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.65, minHeight: 44 }}>
                    {meta.description}
                  </Typography>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2.5, minHeight: 56 }}>
                    {MODULE_ACCESS_LIST.filter((m) => perms.includes(m.key)).map((m) => (
                      <Chip
                        key={m.key}
                        label={m.label}
                        size="small"
                        sx={{
                          height: 24,
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          bgcolor: alpha(meta.color, 0.1),
                          color: meta.color,
                        }}
                      />
                    ))}
                  </Box>

                  {manageAccess === 'edit' && (
                    <Button
                      fullWidth
                      variant="contained"
                      startIcon={<EditIcon />}
                      onClick={() => setEditRole(roleKey)}
                    >
                      Edit access
                    </Button>
                  )}
                  {manageAccess === 'view' && roleKey === 'SUPER_ADMIN' && (
                    <Button fullWidth variant="outlined" disabled startIcon={<LockIcon />}>
                      Full access (cannot edit)
                    </Button>
                  )}
                  {manageAccess === 'view' && roleKey === 'ADMIN' && (
                    <Button fullWidth variant="outlined" disabled startIcon={<VisibilityIcon />}>
                      View only — cannot edit Admin
                    </Button>
                  )}
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <EditRoleAccessDialog
        open={editRole !== null}
        role={editRole}
        permissions={editRole ? map[editRole] ?? [] : []}
        onClose={() => setEditRole(null)}
        onSave={handleSaveAccess}
        saving={isSaving}
      />
    </Box>
  );
};

export default RolesPage;
