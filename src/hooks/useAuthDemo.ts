'use client';

import { useEffect, useState } from 'react';
import { authConfig } from '@/config/auth';
import {
  isDevelopment,
  readDemoSettings,
  subscribeDemoSettings,
  writeDemoSettings,
  type AuthDemoSettings,
} from '@/lib/auth/demoSettings';

const defaults: AuthDemoSettings = { serverDown: false, openRegistration: false };

export function useAuthDemo() {
  const [settings, setSettings] = useState<AuthDemoSettings>(defaults);

  useEffect(() => {
    setSettings(readDemoSettings());
    return subscribeDemoSettings(() => setSettings(readDemoSettings()));
  }, []);

  const update = (patch: Partial<AuthDemoSettings>) => writeDemoSettings({ ...readDemoSettings(), ...patch });

  return {
    enabled: isDevelopment,
    settings,
    update,
    registrationOpen: authConfig.publicRegistration || settings.openRegistration,
  };
}
