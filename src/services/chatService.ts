import { USE_MOCK_API } from '../config/env';
import { chatApiService } from './chatApiService';
import { chatMockService } from './chatMockService';

export type { ChatService } from './chatApiService';

export const chatService = USE_MOCK_API ? chatMockService : chatApiService;
