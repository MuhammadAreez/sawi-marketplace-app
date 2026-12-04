import { ListingStatus } from '../types/listing';
import { SearchCriteria } from '../types/search';

export const queryKeys = {
  feed: (categoryId: string | null, areaId: string | null) =>
    ['feed', categoryId ?? 'for-you', areaId ?? 'anywhere'] as const,
  feedAll: ['feed'] as const,
  listing: (listingId: string) => ['listing', listingId] as const,
  comments: (listingId: string) => ['comments', listingId] as const,
  shareContacts: ['shareContacts'] as const,
  searchAll: ['search'] as const,
  search: (criteria: SearchCriteria) => ['search', criteria] as const,
  searchCount: (criteria: SearchCriteria) => ['searchCount', criteria] as const,
  suggestions: (text: string) => ['suggestions', text] as const,
  trending: ['trending'] as const,
  catalogCounts: ['catalogCounts'] as const,
  profileAll: ['profile'] as const,
  profile: (userId: string) => ['profile', userId] as const,
  profileListings: (userId: string, status: ListingStatus) =>
    ['profile', userId, 'listings', status] as const,
  reviews: (userId: string) => ['profile', userId, 'reviews'] as const,
  favorites: ['profile', 'me', 'favorites'] as const,
  blockedUsers: ['profile', 'me', 'blocked'] as const,
  chats: ['chats'] as const,
  chat: (chatId: string) => ['chats', chatId] as const,
  messages: (chatId: string) => ['chats', chatId, 'messages'] as const,
  listingChat: (listingId: string) => ['chats', 'listing', listingId] as const,
  listingContacts: (listingId: string) =>
    ['listingContacts', listingId] as const,
};
