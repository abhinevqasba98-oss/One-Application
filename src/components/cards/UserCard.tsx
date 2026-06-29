import { Card, CardContent, Typography, Box, Chip, Avatar, Button, alpha } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import ManageAccountsIcon from '@mui/icons-material/ManageAccounts';
import type { User, UserStatus } from '@/types';
import { ROLES } from '@/constants/roles';
import { ROLE_META } from '@/services/permissionService';
import { cardHoverSx } from '@/theme';

interface UserCardProps {
  user: User & { status: UserStatus };
  onAssignRole?: () => void;
}

const UserCard = ({ user, onAssignRole }: UserCardProps) => {
  const isActive = user.status === 'ACTIVE';
  const roleMeta = ROLE_META[user.role];

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        ...cardHoverSx,
        '&:hover': {
          ...cardHoverSx['&:hover'],
          borderColor: (t) => alpha(t.palette.primary.main, 0.2),
        },
      }}
    >
      <CardContent sx={{ p: 2.75, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
          <Avatar
            sx={{
              width: 52,
              height: 52,
              bgcolor: roleMeta.color,
              fontSize: '1.1rem',
              fontWeight: 700,
            }}
          >
            {user.firstName.charAt(0)}
          </Avatar>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif' }} noWrap>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {user.designation ?? ROLES[user.role]}
            </Typography>
          </Box>
          <Chip
            label={user.status}
            size="small"
            sx={{
              fontWeight: 600,
              fontSize: '0.68rem',
              bgcolor: isActive ? alpha('#10b981', 0.1) : alpha('#64748b', 0.1),
              color: isActive ? 'success.main' : 'text.secondary',
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25, flexGrow: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <EmailIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary" noWrap>
              {user.email}
            </Typography>
          </Box>
          {user.mobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <PhoneIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {user.mobile}
              </Typography>
            </Box>
          )}
        </Box>

        <Box sx={{ mt: 2.5, pt: 2, borderTop: 1, borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: onAssignRole ? 1.5 : 0 }}>
            <Chip
              label={ROLES[user.role]}
              size="small"
              sx={{
                fontWeight: 600,
                fontSize: '0.7rem',
                bgcolor: alpha(roleMeta.color, 0.1),
                color: roleMeta.color,
                border: `1px solid ${alpha(roleMeta.color, 0.25)}`,
              }}
            />
            {user.department && (
              <Typography variant="caption" color="text.secondary">
                {user.department}
              </Typography>
            )}
          </Box>
          {onAssignRole && (
            <Button
              fullWidth
              size="small"
              variant="outlined"
              startIcon={<ManageAccountsIcon />}
              onClick={onAssignRole}
            >
              Change role
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default UserCard;
