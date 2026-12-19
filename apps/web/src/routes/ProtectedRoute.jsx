import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { authState } from '@/store/atoms';

export function ProtectedRoute() {
  const { status } = useRecoilValue(authState);
  const location = useLocation();
  if (status !== 'authenticated') return <Navigate to="/login" replace state={{ from: location }} />;
  return <Outlet />;
}

export function GuestRoute() {
  const { status } = useRecoilValue(authState);
  const location = useLocation();
  if (status === 'authenticated') {
    const from = location.state?.from;
    return <Navigate to={from ? from.pathname + from.search : '/'} replace />;
  }
  return <Outlet />;
}
