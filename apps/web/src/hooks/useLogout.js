import { useNavigate } from 'react-router-dom';
import { useSetRecoilState } from 'recoil';
import { authState } from '@/store/atoms';
import { setToken } from '@/utils/token';

export function useLogout() {
  const setAuth = useSetRecoilState(authState);
  const navigate = useNavigate();
  return () => {
    setToken(null);
    setAuth({ status: 'guest', user: null });
    navigate('/login', { replace: true, state: null });
  };
}
