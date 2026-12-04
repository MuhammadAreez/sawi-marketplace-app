import { USE_MOCK_API } from '../config/env';
import { commentApiService } from './commentApiService';
import { commentMockService } from './commentMockService';

export type { CommentService } from './commentApiService';

export const commentService = USE_MOCK_API
  ? commentMockService
  : commentApiService;
