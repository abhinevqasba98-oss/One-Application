import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type SnackbarSeverity = 'success' | 'error' | 'info' | 'warning';

interface UiState {
  globalLoading: boolean;
  snackbar: {
    open: boolean;
    message: string;
    severity: SnackbarSeverity;
  };
}

const initialState: UiState = {
  globalLoading: false,
  snackbar: {
    open: false,
    message: '',
    severity: 'info',
  },
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setGlobalLoading: (state, action: PayloadAction<boolean>) => {
      state.globalLoading = action.payload;
    },
    showSnackbar: (
      state,
      action: PayloadAction<{ message: string; severity?: SnackbarSeverity }>,
    ) => {
      state.snackbar = {
        open: true,
        message: action.payload.message,
        severity: action.payload.severity ?? 'info',
      };
    },
    hideSnackbar: (state) => {
      state.snackbar.open = false;
    },
  },
});

export const { setGlobalLoading, showSnackbar, hideSnackbar } = uiSlice.actions;
export default uiSlice.reducer;
