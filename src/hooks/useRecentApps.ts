import { useCallback, useState } from 'react';

const STORAGE_KEY = 'one-app-recent';
const MAX_RECENT = 6;

const loadRecent = (): string[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as string[]) : [];
  } catch {
    return [];
  }
};

export const useRecentApps = () => {
  const [recentIds, setRecentIds] = useState<string[]>(loadRecent);

  const addRecent = useCallback((id: string) => {
    setRecentIds((prev) => {
      const next = [id, ...prev.filter((item) => item !== id)].slice(0, MAX_RECENT);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { recentIds, addRecent };
};
