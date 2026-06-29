import { useMemo } from 'react';
import { useAppSelector } from '@/store/hooks';
import { createAppTheme } from '@/theme';

export const useAppTheme = () => {
  const mode = useAppSelector((state) => state.theme.mode);
  const theme = useMemo(() => createAppTheme(mode), [mode]);
  return { mode, theme };
};
