import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  alpha,
  Stack,
} from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import type { Role, User } from '@/types';
import { MODULE_ACCESS_LIST, ROLE_META, getPermissionsForRole } from '@/services/permissionService';
import { getFullName } from '@/utils/permissions';

interface AssignRoleDialogProps {
  open: boolean;
  user: (User & { status?: string }) | null;
  onClose: () => void;
  onAssign: (userId: string, role: Role) => void;
  saving?: boolean;
}

const ASSIGNABLE_ROLES: Role[] = ['USER', 'ADMIN', 'SUPER_ADMIN'];

const AssignRoleDialog = ({ open, user, onClose, onAssign, saving = false }: AssignRoleDialogProps) => {
  if (!user) return null;

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontFamily: '"Sora", sans-serif', pb: 1 }}>
        Assign role
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2.5 }}>
          Choose what <strong>{getFullName(user.firstName, user.lastName)}</strong> can access in the portal.
        </Typography>

        <Stack spacing={1.5}>
          {ASSIGNABLE_ROLES.map((role) => {
            const meta = ROLE_META[role];
            const permissions = getPermissionsForRole(role);
            const isCurrent = user.role === role;

            return (
              <Box
                key={role}
                onClick={() => !saving && onAssign(user.id, role)}
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  border: 2,
                  borderColor: isCurrent ? meta.color : 'divider',
                  bgcolor: isCurrent ? alpha(meta.color, 0.08) : 'background.paper',
                  cursor: saving ? 'default' : 'pointer',
                  transition: 'border-color 0.2s ease, background-color 0.2s ease, transform 0.15s ease',
                  '&:hover': saving
                    ? {}
                    : {
                        borderColor: meta.color,
                        bgcolor: alpha(meta.color, 0.06),
                        transform: 'translateY(-1px)',
                      },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        bgcolor: meta.color,
                      }}
                    />
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif' }}>
                      {meta.label}
                    </Typography>
                  </Box>
                  {isCurrent && (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: meta.color }}>
                      <CheckIcon sx={{ fontSize: 18 }} />
                      <Typography variant="caption" sx={{ fontWeight: 700 }}>
                        Current
                      </Typography>
                    </Box>
                  )}
                </Box>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, lineHeight: 1.6 }}>
                  {meta.description}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {MODULE_ACCESS_LIST.filter((m) => permissions.includes(m.key)).map((m) => (
                    <Typography
                      key={m.key}
                      variant="caption"
                      sx={{
                        px: 1,
                        py: 0.25,
                        borderRadius: 1,
                        bgcolor: alpha(meta.color, 0.1),
                        color: meta.color,
                        fontWeight: 600,
                        fontSize: '0.68rem',
                      }}
                    >
                      {m.label}
                    </Typography>
                  ))}
                </Box>
              </Box>
            );
          })}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default AssignRoleDialog;
