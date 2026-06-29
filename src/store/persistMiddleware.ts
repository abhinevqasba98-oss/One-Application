import type { Middleware } from '@reduxjs/toolkit';
import { storageKeys, writeStorage, removeStorage } from '@/store/localStorage';

const AUTH_ACTIONS = new Set([
  'auth/loginSuccess',
  'auth/logout',
  'auth/updateUser',
]);

const THEME_ACTIONS = new Set([
  'theme/toggleTheme',
  'theme/setTheme',
  'theme/toggleSidebar',
  'theme/setSidebarCollapsed',
]);

export const persistMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);

  if (typeof action === 'object' && action !== null && 'type' in action) {
    const type = action.type as string;

    if (AUTH_ACTIONS.has(type)) {
      const { auth } = store.getState();

      if (type === 'auth/logout') {
        removeStorage(storageKeys.auth);
      } else {
        writeStorage(storageKeys.auth, {
          user: auth.user,
          accessToken: auth.accessToken,
          refreshToken: auth.refreshToken,
          isAuthenticated: auth.isAuthenticated,
          rememberMe: auth.rememberMe,
        });
      }
    }

    if (THEME_ACTIONS.has(type)) {
      const { theme } = store.getState();
      writeStorage(storageKeys.theme, {
        mode: theme.mode,
        sidebarCollapsed: theme.sidebarCollapsed,
      });
    }
  }

  return result;
};
