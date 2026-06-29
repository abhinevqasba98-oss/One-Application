import { useCallback } from 'react';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleTheme } from '@/store/slices/themeSlice';

const ThemeToggle = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.theme.mode);
  const isDark = mode === 'dark';

  const handleToggle = useCallback(() => {
    dispatch(toggleTheme());
  }, [dispatch]);

  return (
    <button
      type="button"
      className="theme-toggle"
      data-mode={mode}
      onClick={handleToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
    >
      <span className="theme-toggle__track-icon theme-toggle__track-icon--sun" aria-hidden>
        <LightModeRoundedIcon sx={{ fontSize: 15, color: '#f59e0b' }} />
      </span>
      <span className="theme-toggle__track-icon theme-toggle__track-icon--moon" aria-hidden>
        <DarkModeRoundedIcon sx={{ fontSize: 15, color: '#c7d2fe' }} />
      </span>
      <span className="theme-toggle__thumb" aria-hidden>
        <span key={mode} className="theme-toggle__thumb-icon">
          {isDark ? (
            <DarkModeRoundedIcon sx={{ fontSize: 14 }} />
          ) : (
            <LightModeRoundedIcon sx={{ fontSize: 14 }} />
          )}
        </span>
      </span>
    </button>
  );
};

export default ThemeToggle;
