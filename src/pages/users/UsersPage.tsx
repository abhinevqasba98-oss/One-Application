import { useState } from 'react';
import { Box, Grid, Button } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import PageHeader from '@/components/common/PageHeader';
import UserCard from '@/components/cards/UserCard';
import AssignRoleDialog from '@/components/roles/AssignRoleDialog';
import {
  useGetUsersQuery,
  useUpdateUserRoleMutation,
} from '@/store/api/apiSlice';
import { getApiErrorMessage } from '@/store/api/syncHandler';
import { useAppDispatch } from '@/store/hooks';
import { showSnackbar } from '@/store/slices/uiSlice';
import { useNavigate } from 'react-router-dom';
import type { Role, User } from '@/types';
import type { UserStatus } from '@/types';

type PortalUser = User & { status: UserStatus };

const UsersPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { data: users = [] } = useGetUsersQuery();
  const [updateUserRole, { isLoading: isAssigning }] = useUpdateUserRoleMutation();

  const [assignUser, setAssignUser] = useState<PortalUser | null>(null);

  const handleAssignRole = (userId: string, role: Role) => {
    if (assignUser?.role === role) {
      setAssignUser(null);
      return;
    }

    updateUserRole({ id: userId, role })
      .unwrap()
      .then(() => {
        dispatch(showSnackbar({ message: 'Role assigned successfully', severity: 'success' }));
        setAssignUser(null);
      })
      .catch((err) => {
        dispatch(showSnackbar({ message: getApiErrorMessage(err), severity: 'error' }));
      });
  };

  return (
    <Box>
      <PageHeader
        title="User Management"
        subtitle="Assign User or Admin roles — pick what each person can access"
        action={
          <Button variant="outlined" startIcon={<SecurityIcon />} onClick={() => navigate('/roles')}>
            Configure role access
          </Button>
        }
      />

      <Grid container spacing={2.5}>
        {users.map((user) => (
          <Grid key={user.id} size={{ xs: 12, sm: 6, lg: 3 }}>
            <UserCard user={user} onAssignRole={() => setAssignUser(user)} />
          </Grid>
        ))}
      </Grid>

      <AssignRoleDialog
        open={assignUser !== null}
        user={assignUser}
        onClose={() => setAssignUser(null)}
        onAssign={handleAssignRole}
        saving={isAssigning}
      />
    </Box>
  );
};

export default UsersPage;
