const STORAGE_KEY = 'pp-auth-demo';
const CHANGE_EVENT = 'pp-auth-demo-change';

export type AuthDemoSettings = {
  serverDown: boolean;
  openRegistration: boolean;
};

const defaults: AuthDemoSettings = { serverDown: false, openRegistration: false };

export const isDevelopment = process.env.NODE_ENV !== 'production';

export function readDemoSettings(): AuthDemoSettings {
  if (typeof window === 'undefined' || !isDevelopment) return defaults;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? { ...defaults, ...(JSON.parse(raw) as Partial<AuthDemoSettings>) } : defaults;
  } catch {
    return defaults;
  }
}

export function writeDemoSettings(settings: AuthDemoSettings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // localStorage может быть недоступен — тогда настройки живут до перезагрузки
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function subscribeDemoSettings(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}
