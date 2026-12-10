import type { IconName } from '../buttons';

export type AlertTone = 'success' | 'warning' | 'error' | 'info';

export const toneStyles: Record<AlertTone, { color: string; icon: IconName }> = {
  success: { color: 'success', icon: 'check' },
  warning: { color: 'warning', icon: 'alert' },
  error: { color: 'danger', icon: 'close' },
  info: { color: 'info', icon: 'info' },
};
