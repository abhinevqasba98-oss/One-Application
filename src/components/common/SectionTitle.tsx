import { Box, Typography, type SxProps, type Theme } from '@mui/material';
import type { ReactNode } from 'react';

interface SectionTitleProps {
  icon: ReactNode;
  title: string;
  action?: ReactNode;
  sx?: SxProps<Theme>;
}

const SectionTitle = ({ icon, title, action, sx }: SectionTitleProps) => (
  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, ...sx }}>
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
      <Box
        sx={{
          width: 32,
          height: 32,
          borderRadius: 2,
          bgcolor: (t) => (t.palette.mode === 'light' ? 'rgba(124, 58, 237, 0.08)' : 'rgba(167, 139, 250, 0.12)'),
          color: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon}
      </Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif' }}>
        {title}
      </Typography>
    </Box>
    {action}
  </Box>
);

export default SectionTitle;
