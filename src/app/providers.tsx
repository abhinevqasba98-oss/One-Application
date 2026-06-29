import { type ReactNode } from 'react';
import { Provider } from 'react-redux';
import { CssBaseline, ThemeProvider, Snackbar, Alert } from '@mui/material';
import { store } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { hideSnackbar } from '@/store/slices/uiSlice';
import { useAppTheme } from '@/hooks/useAppTheme';

const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  const { theme } = useAppTheme();
  const dispatch = useAppDispatch();
  const snackbar = useAppSelector((state) => state.ui.snackbar);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => dispatch(hideSnackbar())}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity={snackbar.severity} variant="filled" sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
};

const Providers = ({ children }: { children: ReactNode }) => (
  <Provider store={store}>
    <AppThemeProvider>{children}</AppThemeProvider>
  </Provider>
);

export default Providers;
