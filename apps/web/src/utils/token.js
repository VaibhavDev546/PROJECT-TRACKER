const KEY = 'tracker.token';

export const getToken = () => {
  try { return localStorage.getItem(KEY); } catch { return null; }
};
export const setToken = (token) => {
  try {
    if (token) localStorage.setItem(KEY, token);
    else localStorage.removeItem(KEY);
  } catch { /* storage unavailable: the session lasts until reload */ }
  memory = token;
};

let memory = getToken();
export const currentToken = () => memory;
