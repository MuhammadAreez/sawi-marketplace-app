import { USE_MOCK_API } from '../config/env';
import { authApiService } from './authApiService';
import { authMockService } from './authMockService';

export type { AuthService } from './authApiService';

export const authService = USE_MOCK_API ? authMockService : authApiService;
