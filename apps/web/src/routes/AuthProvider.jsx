import { useCallback, useEffect } from 'react';
import { useRecoilState } from 'recoil';
import { toast } from 'sonner';
import { authState } from '@/store/atoms';
import { authService } from '@/services/auth.service';
import { AUTH_EXPIRED } from '@/services/api';
import { currentToken, setToken } from '@/utils/token';
import { ErrorState, PageSkeleton } from '@/components/common/States';

export default function AuthProvider({ children }) {
  const [auth, setAuth] = useRecoilState(authState);

  const restore = useCallback(async (signal) => {
    if (!currentToken()) return setAuth({ status: 'guest', user: null });
    setAuth({ status: 'loading', user: null });
    try {
      const res = await authService.me(signal);
      setAuth({ status: 'authenticated', user: res.data });
    } catch (error) {
      if (error.canceled) return;
      // A 401 is handled by the listener below. Other errors keep the token.
      if (error.status !== 401) setAuth({ status: 'error', user: null });
    }
  }, [setAuth]);

  useEffect(() => {
    const expire = () => {
      if (!currentToken()) return;
      setToken(null);
      setAuth({ status: 'guest', user: null });
      toast.error('Your session expired. Please log in again.', { id: 'expired' });
    };
    window.addEventListener(AUTH_EXPIRED, expire);
    const controller = new AbortController();
    restore(controller.signal);
    return () => {
      controller.abort();
      window.removeEventListener(AUTH_EXPIRED, expire);
    };
  }, [restore, setAuth]);

  if (auth.status === 'loading') return <div className="p-8"><PageSkeleton /></div>;
  if (auth.status === 'error') {
    return <div className="p-8"><ErrorState error={{ message: 'Cannot reach the server' }} onRetry={() => restore()} /></div>;
  }
  return children;
}
