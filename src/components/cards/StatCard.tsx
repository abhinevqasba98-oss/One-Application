import { Card, CardContent, Typography, Box, alpha, useTheme, type Theme } from '@mui/material';
import { cardHoverShadow } from '@/theme';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: 'primary.main' | 'secondary.main' | 'success.main' | 'warning.main' | 'info.main';
  subtitle?: string;
  index?: number;
}

const resolveColor = (theme: Theme, color: StatCardProps['color']) => {
  switch (color) {
    case 'secondary.main':
      return theme.palette.secondary.main;
    case 'success.main':
      return theme.palette.success.main;
    case 'warning.main':
      return theme.palette.warning.main;
    case 'info.main':
      return theme.palette.info.main;
    default:
      return theme.palette.primary.main;
  }
};

const StatCard = ({
  title,
  value,
  icon,
  color = 'primary.main',
  subtitle,
  index = 0,
}: StatCardProps) => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const resolvedColor = resolveColor(theme, color);

  return (
    <Card
      className="premium-card premium-stat premium-enter"
      style={{ '--enter-delay': `${Math.min(index, 4) * 45}ms` } as React.CSSProperties}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          borderColor: alpha(resolvedColor, isLight ? 0.26 : 0.32),
          boxShadow: cardHoverShadow(isLight),
          '& .stat-value': { color: resolvedColor },
        },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -24,
          right: -24,
          width: 96,
          height: 96,
          borderRadius: '50%',
          bgcolor: alpha(resolvedColor, isLight ? 0.05 : 0.08),
          pointerEvents: 'none',
        }}
      />
      <CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: '0.68rem' }}
            >
              {title}
            </Typography>
            <Typography
              className="stat-value"
              variant="h4"
              sx={{
                mt: 0.75,
                fontWeight: 700,
                letterSpacing: '-0.03em',
                fontFamily: '"Sora", sans-serif',
                color: 'text.primary',
              }}
            >
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box
            className="stat-icon-wrap"
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2.5,
              bgcolor: alpha(resolvedColor, isLight ? 0.08 : 0.14),
              color: resolvedColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: `1px solid ${alpha(resolvedColor, isLight ? 0.14 : 0.18)}`,
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;
