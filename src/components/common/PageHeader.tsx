import { Box, Typography, Breadcrumbs, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  breadcrumbs?: BreadcrumbItem[];
}

const PageHeader = ({ title, subtitle, action, breadcrumbs }: PageHeaderProps) => {
  return (
    <Box
      className="animate-fade-in-up"
      sx={{
        display: 'flex',
        alignItems: { xs: 'flex-start', sm: 'flex-end' },
        justifyContent: 'space-between',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
        mb: 4,
      }}
    >
      <Box sx={{ position: 'relative', pl: 2.5 }}>
        <Box
          sx={{
            position: 'absolute',
            left: 0,
            top: 4,
            bottom: subtitle ? 4 : 8,
            width: 3,
            borderRadius: 4,
            bgcolor: 'primary.main',
          }}
        />

        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumbs
            separator={<NavigateNextIcon sx={{ fontSize: 14, color: 'text.disabled' }} />}
            sx={{ mb: 1 }}
          >
            {breadcrumbs.map((item, index) =>
              item.path && index < breadcrumbs.length - 1 ? (
                <Link
                  key={item.label}
                  component={RouterLink}
                  to={item.path}
                  underline="hover"
                  color="text.secondary"
                  variant="caption"
                  sx={{ fontWeight: 500 }}
                >
                  {item.label}
                </Link>
              ) : (
                <Typography key={item.label} variant="caption" color="text.secondary" sx={{ fontWeight: 500 }}>
                  {item.label}
                </Typography>
              ),
            )}
          </Breadcrumbs>
        )}

        <Typography
          variant="h4"
          sx={{
            fontFamily: '"Sora", sans-serif',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            color: 'text.primary',
            lineHeight: 1.2,
          }}
        >
          {title}
        </Typography>

        {subtitle && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 0.75, maxWidth: 520, lineHeight: 1.65, fontWeight: 400 }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>

      {action && (
        <Box sx={{ flexShrink: 0, alignSelf: { xs: 'stretch', sm: 'center' } }}>{action}</Box>
      )}
    </Box>
  );
};

export default PageHeader;
