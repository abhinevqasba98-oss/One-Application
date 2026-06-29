import { createTheme, alpha, type ThemeOptions } from '@mui/material/styles';

const transition = '0.22s cubic-bezier(0.4, 0, 0.2, 1)';

const light = {
  bg: '#f1f5f9',
  paper: '#ffffff',
  border: '#e2e8f0',
  text: '#0f172a',
  textMuted: '#64748b',
  primary: '#4f46e5',
  primaryHover: '#4338ca',
};

const getDesignTokens = (mode: 'light' | 'dark'): ThemeOptions => {
  const isLight = mode === 'light';

  return {
    palette: {
      mode,
      primary: {
        main: isLight ? light.primary : '#818cf8',
        light: isLight ? '#6366f1' : '#a5b4fc',
        dark: isLight ? light.primaryHover : '#6366f1',
        contrastText: '#ffffff',
      },
      secondary: {
        main: isLight ? '#0284c7' : '#38bdf8',
        light: isLight ? '#0ea5e9' : '#7dd3fc',
        dark: isLight ? '#0369a1' : '#0284c7',
      },
      success: {
        main: isLight ? '#059669' : '#34d399',
      },
      warning: {
        main: isLight ? '#d97706' : '#fbbf24',
      },
      error: {
        main: isLight ? '#dc2626' : '#f87171',
      },
      info: {
        main: isLight ? '#0284c7' : '#22d3ee',
      },
      background: {
        default: isLight ? light.bg : '#09090f',
        paper: isLight ? light.paper : '#13131a',
      },
      divider: isLight ? light.border : alpha('#94a3b8', 0.12),
      text: {
        primary: isLight ? light.text : '#f1f5f9',
        secondary: isLight ? light.textMuted : '#94a3b8',
      },
      action: {
        hover: isLight ? alpha(light.text, 0.04) : alpha('#fff', 0.06),
        selected: isLight ? alpha(light.primary, 0.08) : alpha('#818cf8', 0.14),
      },
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      h4: {
        fontFamily: '"Sora", "DM Sans", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.03em',
        fontSize: '1.75rem',
        color: isLight ? light.text : undefined,
      },
      h5: {
        fontFamily: '"Sora", "DM Sans", sans-serif',
        fontWeight: 700,
        letterSpacing: '-0.025em',
      },
      h6: {
        fontFamily: '"Sora", "DM Sans", sans-serif',
        fontWeight: 600,
        letterSpacing: '-0.02em',
      },
      subtitle1: { fontWeight: 600, letterSpacing: '-0.01em' },
      subtitle2: { fontWeight: 600 },
      body2: { lineHeight: 1.65, color: isLight ? light.textMuted : undefined },
      button: { fontWeight: 600, letterSpacing: '-0.01em' },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarWidth: 'thin',
            scrollbarColor: isLight
              ? `${alpha(light.textMuted, 0.4)} transparent`
              : `${alpha('#818cf8', 0.35)} transparent`,
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 10,
            boxShadow: 'none',
            transition,
            '&:hover': { boxShadow: 'none' },
          },
          contained: {
            background: isLight ? light.primary : '#6366f1',
            boxShadow: isLight ? '0 1px 2px rgba(15, 23, 42, 0.06)' : '0 4px 14px rgba(99, 102, 241, 0.3)',
            '&:hover': {
              background: isLight ? light.primaryHover : '#818cf8',
              boxShadow: isLight ? '0 4px 12px rgba(79, 70, 229, 0.25)' : '0 6px 20px rgba(99, 102, 241, 0.35)',
            },
          },
          outlined: {
            borderColor: isLight ? light.border : undefined,
            borderWidth: 1,
            color: isLight ? light.text : undefined,
            '&:hover': {
              borderWidth: 1,
              borderColor: isLight ? alpha(light.primary, 0.4) : undefined,
              bgcolor: isLight ? alpha(light.primary, 0.04) : alpha('#818cf8', 0.08),
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            border: `1px solid ${isLight ? light.border : alpha('#94a3b8', 0.12)}`,
            boxShadow: isLight
              ? '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)'
              : '0 8px 32px rgba(0, 0, 0, 0.35)',
            transition,
            backgroundImage: 'none',
            backgroundColor: isLight ? light.paper : '#13131a',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isLight ? light.paper : undefined,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            fontWeight: 600,
            borderRadius: 8,
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            borderRight: `1px solid ${isLight ? light.border : alpha('#94a3b8', 0.12)}`,
            backgroundImage: 'none',
            backgroundColor: isLight ? light.paper : '#13131a',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isLight ? light.paper : undefined,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 10,
              backgroundColor: isLight ? light.paper : undefined,
              transition,
              '& fieldset': {
                borderColor: isLight ? light.border : undefined,
              },
              '&:hover fieldset': {
                borderColor: isLight ? alpha(light.textMuted, 0.5) : undefined,
              },
              '&.Mui-focused fieldset': {
                borderColor: isLight ? light.primary : undefined,
                borderWidth: 1,
              },
              '&.Mui-focused': {
                boxShadow: isLight ? `0 0 0 3px ${alpha(light.primary, 0.12)}` : `0 0 0 3px ${alpha('#818cf8', 0.18)}`,
              },
            },
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            marginBottom: 2,
            transition,
            color: isLight ? light.textMuted : undefined,
            '&.Mui-selected': {
              color: isLight ? light.primary : '#818cf8',
              bgcolor: isLight ? alpha(light.primary, 0.08) : alpha('#818cf8', 0.14),
              '&:hover': {
                bgcolor: isLight ? alpha(light.primary, 0.12) : alpha('#818cf8', 0.18),
              },
            },
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 16,
            border: `1px solid ${isLight ? light.border : alpha('#94a3b8', 0.12)}`,
            boxShadow: isLight
              ? '0 24px 48px rgba(15, 23, 42, 0.12)'
              : '0 24px 64px rgba(0, 0, 0, 0.5)',
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            textTransform: 'none',
            fontWeight: 600,
            borderColor: isLight ? light.border : undefined,
            color: isLight ? light.textMuted : undefined,
            '&.Mui-selected': {
              bgcolor: isLight ? alpha(light.primary, 0.08) : undefined,
              color: isLight ? light.primary : undefined,
              borderColor: isLight ? alpha(light.primary, 0.3) : undefined,
            },
          },
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: { fontWeight: 700 },
        },
      },
    },
  };
};

export const SIDEBAR_WIDTH = 280;

export const glassSx = (isLight: boolean) =>
  isLight
    ? {
        bgcolor: light.paper,
        borderBottom: `1px solid ${light.border}`,
      }
    : {
        backdropFilter: 'blur(16px) saturate(180%)',
        bgcolor: alpha('#13131a', 0.85),
      };

/** Lightweight hover lift — used by cards that don't use .premium-card */
export const cardHoverSx = {
  transform: 'translate3d(0, 0, 0)',
  transition: 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.32s ease, box-shadow 0.32s ease',
  '&:hover': {
    transform: 'translate3d(0, -3px, 0)',
    boxShadow: (t: { palette: { mode: string } }) => cardHoverShadow(t.palette.mode === 'light'),
  },
};

export const cardHoverShadow = (isLight: boolean) =>
  isLight
    ? '0 16px 32px rgba(15, 23, 42, 0.08), 0 4px 8px rgba(15, 23, 42, 0.04)'
    : '0 20px 40px rgba(99, 102, 241, 0.14), 0 6px 16px rgba(0, 0, 0, 0.3)';

export const surfaceMutedSx = (isLight: boolean) =>
  isLight ? { bgcolor: '#f8fafc', border: '1px solid #e2e8f0' } : { bgcolor: alpha('#fff', 0.04), border: '1px solid rgba(148,163,184,0.12)' };

export const createAppTheme = (mode: 'light' | 'dark') => createTheme(getDesignTokens(mode));
