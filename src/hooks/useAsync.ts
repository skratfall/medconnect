/**
 * hooks/useAsync.ts
 * Hook para manejar operaciones asíncronas
 */

import { useState, useCallback, useEffect } from 'react';
import { logger } from '../utils/logger';

export interface AsyncState<T = any> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

type AsyncFn<T> = () => Promise<T>;

export const useAsync = <T = any>(
  asyncFunction: AsyncFn<T>,
  immediate = true
): AsyncState<T> & { execute: () => Promise<void> } => {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: immediate,
    error: null,
  });

  const execute = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const response = await asyncFunction();
      setState({ data: response, loading: false, error: null });
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      logger.error('Async operation failed', error);
      setState({ data: null, loading: false, error });
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (!immediate) return;
    execute();
  }, [execute, immediate]);

  return { ...state, execute };
};
