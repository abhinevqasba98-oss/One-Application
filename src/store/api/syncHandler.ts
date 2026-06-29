import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';

type SyncQueryResult<T> = { data: T } | { error: FetchBaseQueryError };

export function runSyncQuery<T>(fn: () => T): SyncQueryResult<T> {
  try {
    return { data: fn() };
  } catch (error) {
    return {
      error: {
        status: 'CUSTOM_ERROR',
        error: error instanceof Error ? error.message : 'Something went wrong',
      },
    };
  }
}

export function getApiErrorMessage(error: unknown): string {
  if (typeof error === 'string') return error;
  if (error && typeof error === 'object' && 'data' in error) {
    const data = (error as { data?: unknown }).data;
    if (typeof data === 'string') return data;
  }
  if (error instanceof Error) return error.message;
  return 'Something went wrong';
}
