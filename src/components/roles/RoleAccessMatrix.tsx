import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  alpha,
  useTheme,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import type { Role } from '@/types';
import { MODULE_ACCESS_LIST, ROLE_META } from '@/services/permissionService';

interface RoleAccessMatrixProps {
  accessMap: Record<Role, string[]>;
  visibleRoles: Role[];
}

const RoleAccessMatrix = ({ accessMap, visibleRoles }: RoleAccessMatrixProps) => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  return (
    <TableContainer
      component={Paper}
      variant="outlined"
      sx={{ borderRadius: 3, overflow: 'hidden' }}
    >
      <Table size="small">
        <TableHead>
          <TableRow sx={{ bgcolor: isLight ? '#f8fafc' : alpha('#fff', 0.03) }}>
            <TableCell sx={{ fontWeight: 700, minWidth: 180 }}>Portal area</TableCell>
            {visibleRoles.map((role) => (
              <TableCell key={role} align="center" sx={{ fontWeight: 700, minWidth: 100 }}>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.25 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      bgcolor: ROLE_META[role].color,
                    }}
                  />
                  {ROLE_META[role].label}
                </Box>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {MODULE_ACCESS_LIST.map((module) => (
            <TableRow
              key={module.key}
              sx={{
                '&:last-child td': { borderBottom: 0 },
                '&:hover': { bgcolor: isLight ? alpha('#4f46e5', 0.02) : alpha('#fff', 0.02) },
              }}
            >
              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {module.label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {module.description}
                </Typography>
              </TableCell>
              {visibleRoles.map((role) => {
                const hasAccess = accessMap[role]?.includes(module.key);
                return (
                  <TableCell key={role} align="center">
                    {hasAccess ? (
                      <CheckCircleIcon sx={{ fontSize: 20, color: 'success.main' }} />
                    ) : (
                      <CancelIcon sx={{ fontSize: 20, color: 'text.disabled', opacity: 0.45 }} />
                    )}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default RoleAccessMatrix;
