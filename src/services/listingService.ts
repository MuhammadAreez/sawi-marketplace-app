import { USE_MOCK_API } from '../config/env';
import { listingApiService } from './listingApiService';
import { listingMockService } from './listingMockService';

export type { ListingService } from './listingApiService';

export const listingService = USE_MOCK_API
  ? listingMockService
  : listingApiService;
