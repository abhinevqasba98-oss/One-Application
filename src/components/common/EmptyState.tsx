import { Box, Typography, Button } from '@mui/material';
import SearchOffIcon from '@mui/icons-material/SearchOff';

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const EmptyState = ({ title, description, actionLabel, onAction }: EmptyStateProps) => (
  <Box
    sx={{
      textAlign: 'center',
      py: 8,
      px: 3,
      borderRadius: 3,
      border: '1px dashed',
      borderColor: 'divider',
      bgcolor: 'background.paper',
    }}
  >
    <Box
      sx={{
        width: 56,
        height: 56,
        borderRadius: 2.5,
        bgcolor: 'action.hover',
        color: 'text.secondary',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        mx: 'auto',
        mb: 2,
      }}
    >
      <SearchOffIcon sx={{ fontSize: 28 }} />
    </Box>
    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.75, fontFamily: '"Sora", sans-serif', color: 'text.primary' }}>
      {title}
    </Typography>
    {description && (
      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 380, mx: 'auto', lineHeight: 1.7 }}>
        {description}
      </Typography>
    )}
    {actionLabel && onAction && (
      <Button variant="outlined" size="small" onClick={onAction} sx={{ mt: 3 }}>
        {actionLabel}
      </Button>
    )}
  </Box>
);

export default EmptyState;
