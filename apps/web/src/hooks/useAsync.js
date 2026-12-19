import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Runs fn(signal) when deps change. reload() refetches and keeps the current data
 * on screen. Stale and unmounted requests are aborted.
 */
export function useAsync(fn, deps = []) {
  const key = JSON.stringify(deps);
  const [version, setVersion] = useState(0);
  const [state, setState] = useState({ key, data: null, error: null, loading: true });
  const fnRef = useRef(fn);
  fnRef.current = fn;

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => (s.key === key ? { ...s, error: null } : { key, data: null, error: null, loading: true }));
    fnRef.current(controller.signal).then(
      (data) => !controller.signal.aborted && setState({ key, data, error: null, loading: false }),
      (error) => !controller.signal.aborted && setState((s) => ({ ...s, key, error, loading: false })),
    );
    return () => controller.abort();
  }, [key, version]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const fresh = state.key === key;
  return {
    data: fresh ? state.data : null,
    error: fresh ? state.error : null,
    loading: fresh ? state.loading : true,
    reload,
  };
}
