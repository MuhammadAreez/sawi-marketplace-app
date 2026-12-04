import { USE_MOCK_API } from '../config/env';
import { searchApiService } from './searchApiService';
import { searchMockService } from './searchMockService';

export type { SearchService } from './searchApiService';

export const searchService = USE_MOCK_API
  ? searchMockService
  : searchApiService;
