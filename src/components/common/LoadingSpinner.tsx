import { Box, CircularProgress, Typography, alpha } from '@mui/material';

interface LoadingSpinnerProps {
  fullScreen?: boolean;
  message?: string;
}

const LoadingSpinner = ({ fullScreen = false, message }: LoadingSpinnerProps) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 2,
      minHeight: fullScreen ? '100vh' : 240,
    }}
  >
    <Box sx={{ position: 'relative' }}>
      <CircularProgress
        size={44}
        thickness={3}
        variant="determinate"
        value={100}
        sx={{ color: (t) => alpha(t.palette.primary.main, 0.15) }}
      />
      <CircularProgress
        size={44}
        thickness={3}
        sx={{ color: 'primary.main', position: 'absolute', left: 0, top: 0 }}
      />
    </Box>
    {message && (
      <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
        {message}
      </Typography>
    )}
  </Box>
);

export default LoadingSpinner;
