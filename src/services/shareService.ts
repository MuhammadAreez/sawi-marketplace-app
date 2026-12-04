import { USE_MOCK_API } from '../config/env';
import { shareApiService } from './shareApiService';
import { shareMockService } from './shareMockService';

export type { ShareService } from './shareApiService';

export const shareService = USE_MOCK_API ? shareMockService : shareApiService;
