import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Chip,
  useMediaQuery,
  useTheme,
  alpha,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AppsIcon from '@mui/icons-material/Apps';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import PersonIcon from '@mui/icons-material/Person';
import PeopleIcon from '@mui/icons-material/People';
import SecurityIcon from '@mui/icons-material/Security';
import HistoryIcon from '@mui/icons-material/History';
import SettingsIcon from '@mui/icons-material/Settings';
import LogoutIcon from '@mui/icons-material/Logout';
import GridViewIcon from '@mui/icons-material/GridView';
import { NAV_ITEMS } from '@/constants/permissions';
import { useAuth } from '@/hooks/useAuth';
import { usePermissions } from '@/hooks/usePermissions';
import { getFullName } from '@/utils/permissions';
import { ROLES } from '@/constants/roles';
import { ROLE_META } from '@/services/permissionService';
import { SIDEBAR_WIDTH, glassSx } from '@/theme';
import ThemeToggle from '@/components/common/ThemeToggle';

const iconMap: Record<string, React.ReactNode> = {
  Dashboard: <DashboardIcon sx={{ fontSize: 20 }} />,
  Apps: <AppsIcon sx={{ fontSize: 20 }} />,
  VpnKey: <VpnKeyIcon sx={{ fontSize: 20 }} />,
  Person: <PersonIcon sx={{ fontSize: 20 }} />,
  People: <PeopleIcon sx={{ fontSize: 20 }} />,
  Security: <SecurityIcon sx={{ fontSize: 20 }} />,
  History: <HistoryIcon sx={{ fontSize: 20 }} />,
  Settings: <SettingsIcon sx={{ fontSize: 20 }} />,
};

const MainLayout = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { can } = usePermissions();
  const isLight = theme.palette.mode === 'light';
  const roleColor = user ? ROLE_META[user.role].color : theme.palette.primary.main;

  const navItems = NAV_ITEMS.filter((item) => can(item.permission));

  const drawer = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        bgcolor: isLight ? '#fafbfc' : alpha('#13131a', 0.98),
      }}
    >
      <Box
        sx={{
          px: 2.5,
          py: 3,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: 2.5,
            bgcolor: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: isLight ? '0 4px 12px rgba(79, 70, 229, 0.22)' : '0 6px 20px rgba(129, 140, 248, 0.3)',
          }}
        >
          <GridViewIcon sx={{ color: '#fff', fontSize: 22 }} />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 700, lineHeight: 1.2, fontFamily: '"Sora", sans-serif', letterSpacing: '-0.02em' }}
            noWrap
          >
            one-Application
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Enterprise Portal
          </Typography>
        </Box>
      </Box>

      <Box sx={{ px: 2.5, pt: 2.5, pb: 0.5 }}>
        <Typography
          variant="caption"
          sx={{
            color: 'text.secondary',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            fontSize: '0.62rem',
          }}
        >
          Menu
        </Typography>
      </Box>

      <List sx={{ px: 1.5, py: 0.5, flex: 1 }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <ListItemButton
              key={item.path}
              selected={isActive}
              onClick={() => {
                navigate(item.path);
                setMobileOpen(false);
              }}
              sx={{
                py: 1.1,
                px: 1.25,
                mb: 0.5,
                borderRadius: 2.5,
                position: 'relative',
                '&.Mui-selected': {
                  bgcolor: alpha(theme.palette.primary.main, isLight ? 0.1 : 0.16),
                  color: 'primary.main',
                  '& .nav-icon-wrap': {
                    bgcolor: alpha(theme.palette.primary.main, isLight ? 0.14 : 0.22),
                    color: 'primary.main',
                  },
                  '&:hover': {
                    bgcolor: alpha(theme.palette.primary.main, isLight ? 0.12 : 0.2),
                  },
                },
                '&:hover .nav-icon-wrap': {
                  bgcolor: alpha(theme.palette.primary.main, isLight ? 0.08 : 0.12),
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 44 }}>
                <Box
                  className="nav-icon-wrap"
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isActive ? 'primary.main' : 'text.secondary',
                    bgcolor: isActive ? alpha(theme.palette.primary.main, isLight ? 0.14 : 0.22) : 'transparent',
                    transition: 'background-color 0.2s ease, color 0.2s ease',
                  }}
                >
                  {iconMap[item.icon]}
                </Box>
              </ListItemIcon>
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: '0.875rem',
                      fontWeight: isActive ? 600 : 500,
                      letterSpacing: '-0.01em',
                    },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      {user && (
        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
          <Box
            sx={{
              p: 1.75,
              borderRadius: 2.5,
              border: 1,
              borderColor: 'divider',
              bgcolor: isLight ? '#fff' : alpha('#fff', 0.03),
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.25 }}>
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: alpha(roleColor, 0.15),
                  color: roleColor,
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  border: `1px solid ${alpha(roleColor, 0.25)}`,
                }}
              >
                {user.firstName?.charAt(0)}
              </Avatar>
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.3 }} noWrap>
                  {getFullName(user.firstName, user.lastName)}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {user.email}
                </Typography>
              </Box>
            </Box>
            <Chip
              label={ROLES[user.role]}
              size="small"
              sx={{
                height: 24,
                fontWeight: 600,
                fontSize: '0.68rem',
                bgcolor: alpha(roleColor, 0.1),
                color: roleColor,
                border: `1px solid ${alpha(roleColor, 0.2)}`,
              }}
            />
          </Box>
        </Box>
      )}
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {!isLight && (
        <Box
          sx={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 0,
            background:
              'radial-gradient(ellipse 70% 50% at 90% 0%, rgba(129, 140, 248, 0.07), transparent 55%), radial-gradient(ellipse 50% 40% at 5% 95%, rgba(56, 189, 248, 0.04), transparent 50%)',
          }}
        />
      )}

      <AppBar
        position="fixed"
        elevation={0}
        color="inherit"
        sx={{
          width: { md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
          ml: { md: `${SIDEBAR_WIDTH}px` },
          borderBottom: 1,
          borderColor: (t) => alpha(t.palette.divider, 0.8),
          ...glassSx(isLight),
          zIndex: theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar sx={{ minHeight: { xs: 60, sm: 64 }, gap: 1.5, justifyContent: 'flex-end' }}>
          {isMobile && (
            <IconButton edge="start" onClick={() => setMobileOpen(true)} sx={{ mr: 'auto' }}>
              <MenuIcon />
            </IconButton>
          )}
          {!isMobile && <Box sx={{ flexGrow: 1 }} />}
          <ThemeToggle />
          <IconButton size="small" onClick={(e) => setAnchorEl(e.currentTarget)}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                bgcolor: alpha(roleColor, 0.15),
                color: roleColor,
                fontWeight: 700,
                fontSize: '0.875rem',
                border: `1px solid ${alpha(roleColor, 0.2)}`,
              }}
            >
              {user?.firstName?.charAt(0)}
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={!!anchorEl}
            onClose={() => setAnchorEl(null)}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            slotProps={{
              paper: {
                sx: {
                  minWidth: 240,
                  mt: 1.5,
                  borderRadius: 3,
                  border: 1,
                  borderColor: 'divider',
                },
              },
            }}
          >
            <Box sx={{ px: 2, py: 2 }}>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {user ? getFullName(user.firstName, user.lastName) : ''}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.email}
              </Typography>
            </Box>
            <Divider />
            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                navigate('/profile');
              }}
            >
              <ListItemIcon>
                <PersonIcon fontSize="small" />
              </ListItemIcon>
              Profile
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                signOut();
              }}
            >
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: { md: 0 }, zIndex: theme.zIndex.drawer }}>
        <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={isMobile ? mobileOpen : true}
          onClose={() => setMobileOpen(false)}
          sx={{
            '& .MuiDrawer-paper': {
              width: SIDEBAR_WIDTH,
              boxSizing: 'border-box',
              borderRight: 1,
              borderColor: 'divider',
            },
          }}
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          width: { md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
          mt: { xs: 7.5, sm: 8 },
          maxWidth: 1480,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
