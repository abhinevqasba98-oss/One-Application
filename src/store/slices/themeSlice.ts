import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { readStorage, storageKeys } from '@/store/localStorage';

type ThemeMode = 'light' | 'dark';

interface ThemeState {
  mode: ThemeMode;
  sidebarCollapsed: boolean;
}

const defaultState: ThemeState = {
  mode: 'light',
  sidebarCollapsed: false,
};

const loadThemeState = (): ThemeState => {
  const persisted = readStorage<ThemeState>(storageKeys.theme);
  if (!persisted) return defaultState;

  return {
    ...defaultState,
    ...persisted,
  };
};

const initialState: ThemeState = loadThemeState();

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    },
    setTheme: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload;
    },
  },
});

export const { toggleTheme, setTheme, toggleSidebar, setSidebarCollapsed } = themeSlice.actions;
export default themeSlice.reducer;
