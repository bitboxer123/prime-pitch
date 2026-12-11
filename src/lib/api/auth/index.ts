import { authConfig } from '@/config/auth';
import { httpAuthApi } from './httpAuthApi';
import { mockAuthApi } from './mockAuthApi';
import type { AuthApi } from './types';

export type { AuthApi } from './types';

export const authApi: AuthApi = authConfig.useMockApi ? mockAuthApi : httpAuthApi;
