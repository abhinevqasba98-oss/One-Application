import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip,
  alpha,
  Stack,
} from '@mui/material';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import DeleteIcon from '@mui/icons-material/Delete';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import type { Credential } from '@/types';
import { cardHoverSx } from '@/theme';

interface CredentialCardProps {
  credential: Credential;
  passwordVisible: boolean;
  onTogglePassword: () => void;
  onCopy: (password: string) => void;
  onDelete: () => void;
}

const CredentialCard = ({
  credential,
  passwordVisible,
  onTogglePassword,
  onCopy,
  onDelete,
}: CredentialCardProps) => (
  <Card
    sx={{
      height: '100%',
      ...cardHoverSx,
      '&:hover': {
        ...cardHoverSx['&:hover'],
        borderColor: (t) => alpha(t.palette.primary.main, 0.2),
      },
    }}
  >
    <CardContent sx={{ p: 2.75, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 3,
              background: (t) =>
                `linear-gradient(135deg, ${alpha(t.palette.primary.main, 0.15)} 0%, ${alpha(t.palette.secondary.main, 0.1)} 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'primary.main',
            }}
          >
            <VpnKeyIcon fontSize="small" />
          </Box>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif' }}>
              {credential.applicationName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {credential.username}
            </Typography>
          </Box>
        </Box>
        <Tooltip title="Delete">
          <IconButton size="small" onClick={onDelete} sx={{ color: 'error.main' }}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Box>

      <Box
        sx={{
          p: 1.5,
          borderRadius: 2.5,
          bgcolor: (t) => alpha(t.palette.primary.main, t.palette.mode === 'light' ? 0.03 : 0.08),
          border: 1,
          borderColor: 'divider',
          mb: 2,
        }}
      >
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '0.04em' }}>
          PASSWORD
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.5 }}>
          <Typography
            variant="body2"
            sx={{ fontFamily: 'monospace', fontWeight: 500, letterSpacing: passwordVisible ? 0 : '0.15em' }}
          >
            {passwordVisible ? credential.password : '••••••••••••'}
          </Typography>
          <Box>
            <Tooltip title={passwordVisible ? 'Hide' : 'Show'}>
              <IconButton size="small" onClick={onTogglePassword}>
                {passwordVisible ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
              </IconButton>
            </Tooltip>
            <Tooltip title="Copy password">
              <IconButton size="small" onClick={() => onCopy(credential.password)}>
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Box>

      {credential.notes && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1, lineHeight: 1.65 }}>
          {credential.notes}
        </Typography>
      )}

      <Stack direction="row" spacing={0.75} sx={{ flexWrap: 'wrap', gap: 0.75, mt: 'auto' }}>
        {credential.tags.map((tag) => (
          <Chip
            key={tag}
            label={tag}
            size="small"
            sx={{
              height: 24,
              fontSize: '0.7rem',
              bgcolor: (t) => alpha(t.palette.secondary.main, 0.08),
              color: 'secondary.main',
              fontWeight: 600,
            }}
          />
        ))}
        {credential.url && (
          <Chip
            icon={<OpenInNewIcon sx={{ fontSize: '14px !important' }} />}
            label="Open"
            size="small"
            clickable
            component="a"
            href={credential.url}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ height: 24, fontSize: '0.7rem', fontWeight: 600 }}
          />
        )}
      </Stack>
    </CardContent>
  </Card>
);

export default CredentialCard;
