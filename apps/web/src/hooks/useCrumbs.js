import { useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';

export function useCrumbs(items) {
  const { setCrumbs } = useOutletContext();
  const key = JSON.stringify(items);
  useEffect(() => {
    if (key) setCrumbs(JSON.parse(key));
  }, [key, setCrumbs]);
}
