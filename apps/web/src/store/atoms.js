import { atom } from 'recoil';

const persisted = (key) => ({ setSelf, onSet }) => {
  try {
    const saved = localStorage.getItem(key);
    if (saved !== null) setSelf(JSON.parse(saved));
  } catch { /* ignore */ }
  onSet((value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  });
};

// status: 'loading' | 'authenticated' | 'guest' | 'error'
export const authState = atom({ key: 'auth', default: { status: 'loading', user: null } });

export const sidebarCollapsedState = atom({
  key: 'sidebarCollapsed',
  default: false,
  effects: [persisted('tracker.sidebarCollapsed')],
});

export const projectViewState = atom({
  key: 'projectView',
  default: 'grid',
  effects: [persisted('tracker.projectView')],
});
