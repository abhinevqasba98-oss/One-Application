import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { loginSuccess, logout, setError, setLoading } from '@/store/slices/authSlice';
import { showSnackbar } from '@/store/slices/uiSlice';
import { login as loginUser } from '@/services/authService';
import type { LoginCredentials } from '@/types';
import { ROUTES } from '@/constants/routes';

export const useAuth = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.auth);

  const login = useCallback(
    (credentials: LoginCredentials) => {
      try {
        dispatch(setLoading(true));
        dispatch(setError(null));

        const response = loginUser(credentials);

        dispatch(
          loginSuccess({
            user: response.user,
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
            rememberMe: credentials.rememberMe,
          }),
        );
        dispatch(showSnackbar({ message: 'Login successful', severity: 'success' }));
        navigate(ROUTES.DASHBOARD);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Login failed';
        dispatch(setError(message));
        dispatch(showSnackbar({ message, severity: 'error' }));
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch, navigate],
  );

  const signOut = useCallback(() => {
    dispatch(logout());
    navigate(ROUTES.LOGIN);
    dispatch(showSnackbar({ message: 'Logged out successfully', severity: 'info' }));
  }, [dispatch, navigate]);

  return { ...auth, login, signOut };
};
