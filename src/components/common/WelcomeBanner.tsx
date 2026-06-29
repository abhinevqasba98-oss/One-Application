import { Box, Typography, Avatar, Chip, useTheme } from '@mui/material';
import { getTimeGreeting } from '@/utils/greeting';
import { ROLES } from '@/constants/roles';
import type { Role } from '@/types';

interface WelcomeBannerProps {
  firstName: string;
  role: Role;
  subtitle?: string;
}

const WelcomeBanner = ({ firstName, role, subtitle }: WelcomeBannerProps) => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';

  return (
    <Box
      className="animate-fade-in-up"
      sx={{
        mb: 3.5,
        p: { xs: 2.5, md: 3 },
        borderRadius: 3,
        border: 1,
        borderColor: 'divider',
        bgcolor: 'background.paper',
        boxShadow: isLight ? '0 1px 3px rgba(15, 23, 42, 0.06)' : '0 8px 32px rgba(0, 0, 0, 0.3)',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <Avatar
          sx={{
            width: 52,
            height: 52,
            bgcolor: 'primary.main',
            fontWeight: 700,
            fontSize: '1.2rem',
          }}
        >
          {firstName.charAt(0)}
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 200 }}>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 700,
              letterSpacing: '-0.03em',
              fontFamily: '"Sora", sans-serif',
              color: 'text.primary',
              mb: 0.5,
            }}
          >
            {getTimeGreeting()}, {firstName}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            <Chip
              label={ROLES[role]}
              size="small"
              color="primary"
              variant="outlined"
              sx={{ fontWeight: 600, height: 24 }}
            />
            {subtitle && (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default WelcomeBanner;
