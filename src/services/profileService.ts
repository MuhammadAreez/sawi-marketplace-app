import { USE_MOCK_API } from '../config/env';
import { profileApiService } from './profileApiService';
import { profileMockService } from './profileMockService';

export type { ProfileService } from './profileApiService';

export const profileService = USE_MOCK_API
  ? profileMockService
  : profileApiService;
