import { Outlet, Link as RouterLink, useLocation } from 'react-router-dom';
import { Box, Container, Paper, Typography, Link, Stack, alpha, useTheme } from '@mui/material';
import GridViewIcon from '@mui/icons-material/GridView';
import AppsOutlinedIcon from '@mui/icons-material/AppsOutlined';
import VpnKeyOutlinedIcon from '@mui/icons-material/VpnKeyOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import { ROUTES } from '@/constants/routes';
import ThemeToggle from '@/components/common/ThemeToggle';

const highlights = [
  { icon: <AppsOutlinedIcon fontSize="small" />, title: 'Unified access', desc: 'Launch all enterprise apps from one dashboard' },
  { icon: <VpnKeyOutlinedIcon fontSize="small" />, title: 'Secure vault', desc: 'Encrypted credential storage at your fingertips' },
  { icon: <ShieldOutlinedIcon fontSize="small" />, title: 'Role-based control', desc: 'Granular permissions for every team member' },
];

const authFooterLinks: Record<string, { to: string; label: string }> = {
  [ROUTES.REGISTER]: { to: ROUTES.LOGIN, label: 'Back to sign in' },
  [ROUTES.FORGOT_PASSWORD]: { to: ROUTES.LOGIN, label: 'Back to sign in' },
  [ROUTES.RESET_PASSWORD]: { to: ROUTES.LOGIN, label: 'Back to sign in' },
};

const AuthLayout = () => {
  const theme = useTheme();
  const isLight = theme.palette.mode === 'light';
  const { pathname } = useLocation();
  const footerLink = authFooterLinks[pathname];

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default', position: 'relative' }}>
      <Box
        sx={{
          position: 'fixed',
          top: { xs: 16, sm: 20 },
          right: { xs: 16, sm: 24 },
          zIndex: 1100,
          display: 'flex',
          alignItems: 'center',
          p: 0.75,
          borderRadius: 99,
          border: 1,
          borderColor: 'divider',
          bgcolor: isLight ? alpha('#fff', 0.9) : alpha('#13131a', 0.85),
          backdropFilter: 'blur(12px)',
          boxShadow: isLight
            ? '0 4px 16px rgba(15, 23, 42, 0.06)'
            : '0 8px 24px rgba(0, 0, 0, 0.35)',
        }}
      >
        <ThemeToggle />
      </Box>
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: { md: 5, lg: 7 },
          position: 'relative',
          overflow: 'hidden',
          background: isLight
            ? 'linear-gradient(160deg, #eef2ff 0%, #f8fafc 45%, #f1f5f9 100%)'
            : 'linear-gradient(160deg, #0f0f1a 0%, #13131a 50%, #1e1b4b 100%)',
          borderRight: 1,
          borderColor: 'divider',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -80,
            right: -80,
            width: 280,
            height: 280,
            borderRadius: '50%',
            bgcolor: alpha(theme.palette.primary.main, isLight ? 0.08 : 0.12),
            pointerEvents: 'none',
          }}
        />

        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 6 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.5,
                bgcolor: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: isLight ? '0 8px 20px rgba(79, 70, 229, 0.25)' : '0 8px 28px rgba(99, 102, 241, 0.35)',
              }}
            >
              <GridViewIcon sx={{ color: '#fff', fontSize: 26 }} />
            </Box>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif', lineHeight: 1.2 }}>
                one-Application
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Enterprise Portal
              </Typography>
            </Box>
          </Box>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              mb: 2,
              maxWidth: 420,
              letterSpacing: '-0.03em',
              fontFamily: '"Sora", sans-serif',
              lineHeight: 1.2,
            }}
          >
            One place for every app your team needs
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, lineHeight: 1.75 }}>
            Sign in once. Launch tools, manage credentials, and control access — without switching tabs all day.
          </Typography>

          <Stack spacing={1.25}>
            {highlights.map((item) => (
              <Box
                key={item.title}
                sx={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 1.5,
                  p: 1.75,
                  borderRadius: 2.5,
                  bgcolor: isLight ? alpha('#fff', 0.75) : alpha('#fff', 0.04),
                  border: 1,
                  borderColor: isLight ? alpha('#e2e8f0', 0.9) : 'divider',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: 2,
                    flexShrink: 0,
                    bgcolor: alpha(theme.palette.primary.main, isLight ? 0.1 : 0.18),
                    color: 'primary.main',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.icon}
                </Box>
                <Box>
                  <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.25 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.55 }}>
                    {item.desc}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Stack>
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ position: 'relative', zIndex: 1, opacity: 0.85 }}>
          Secure · Role-based · Built for enterprise teams
        </Typography>
      </Box>

      <Box
        sx={{
          flex: { xs: 1, md: '0 0 520px', lg: '0 0 540px' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2, sm: 4 },
        }}
      >
        <Container maxWidth="sm" disableGutters sx={{ width: '100%', maxWidth: 420 }}>
          <Box sx={{ textAlign: 'center', mb: 3, display: { md: 'none' } }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.5,
                bgcolor: 'primary.main',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 1.5,
                boxShadow: '0 6px 16px rgba(79, 70, 229, 0.25)',
              }}
            >
              <GridViewIcon sx={{ color: '#fff', fontSize: 24 }} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700, fontFamily: '"Sora", sans-serif' }}>
              one-Application
            </Typography>
          </Box>

          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 3.5 },
              borderRadius: 3.5,
              border: 1,
              borderColor: 'divider',
              bgcolor: 'background.paper',
              boxShadow: isLight
                ? '0 8px 32px rgba(15, 23, 42, 0.08), 0 2px 8px rgba(15, 23, 42, 0.04)'
                : '0 24px 64px rgba(0, 0, 0, 0.45)',
            }}
          >
            <Outlet />
          </Paper>

          {footerLink && (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 2.5 }}>
              <Link component={RouterLink} to={footerLink.to} underline="hover" sx={{ fontWeight: 500 }}>
                {footerLink.label}
              </Link>
            </Typography>
          )}
        </Container>
      </Box>
    </Box>
  );
};

export default AuthLayout;
