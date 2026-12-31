import { useRef, useEffect, useState, useCallback } from 'react';

/**
 * Generic wrapper for a GET-style async call. Pass a memoized fetcher
 * function; the hook handles loading/error/data state and exposes a
 * `refetch` for actions that need to reload data (e.g. after a status change).
 */
export const useFetch = (fetcher, deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const generation = useRef(0);
  const load = useCallback(async () => {
    const id = ++generation.current;
    setLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      if (id === generation.current) setData(result);
    } catch (err) {
      if (id === generation.current) setError(err?.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      if (id === generation.current) setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    load();
    return () => { generation.current += 1; };
  }, [load]);

  return { data, loading, error, refetch: load };
};
