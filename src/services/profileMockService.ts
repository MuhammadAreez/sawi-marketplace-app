import { images } from '../../assets/images';
import {
  BlockedUser,
  Review,
  UserProfile,
  UserReviews,
} from '../types/profile';
import { ApiError } from '../utils/apiError';
import {
  blockMockUser,
  mockBlockedUsers,
  mockListings,
  unblockMockUser,
} from './listingMockService';
import { hoursAgo, mockDelay, MOCK_USER_ID } from './mockUtils';
import { ProfileService } from './profileApiService';

const DAY_HOURS = 24;

const member = (
  id: string,
  name: string,
  avatar: UserProfile['avatar'],
  memberSince: string,
): UserProfile => ({
  id,
  name,
  avatar,
  areaName: 'Dubai',
  memberSince,
  isVerified: false,
  rating: 0,
  reviewCount: 0,
  listingCount: 0,
  responseRate: 0.9,
  responseMinutes: 60,
});

const profiles: Record<string, UserProfile> = {
  [MOCK_USER_ID]: {
    id: MOCK_USER_ID,
    name: 'Yousef A.',
    avatar: images.avatarMe,
    areaName: 'Downtown Dubai',
    memberSince: '2024-01-12T00:00:00Z',
    isVerified: false,
    rating: 0,
    reviewCount: 0,
    listingCount: 0,
    responseRate: 0.96,
    responseMinutes: 40,
  },
  'seller-ahmed': {
    id: 'seller-ahmed',
    name: 'Ahmed K.',
    avatar: images.avatarAhmed,
    areaName: 'Downtown Dubai',
    memberSince: '2024-01-03T00:00:00Z',
    isVerified: true,
    rating: 4.8,
    reviewCount: 32,
    listingCount: 0,
    responseRate: 0.96,
    responseMinutes: 35,
  },
  'user-sara': member(
    'user-sara',
    'Sara M.',
    images.avatarSara,
    '2025-03-02T00:00:00Z',
  ),
  'user-omar': member(
    'user-omar',
    'Omar H.',
    images.avatarOmar,
    '2024-11-20T00:00:00Z',
  ),
  'user-noor': member(
    'user-noor',
    'Noor S.',
    images.avatarNoor,
    '2024-08-09T00:00:00Z',
  ),
  'user-lina': member(
    'user-lina',
    'Lina T.',
    images.avatarLina,
    '2025-06-14T00:00:00Z',
  ),
};

const review = (
  id: string,
  name: string,
  rating: number,
  ageDays: number,
  listingTitle: string,
  body: string,
): Review => ({
  id,
  author: { id: `user-${id}`, name, avatar: images.avatarPlaceholder },
  rating,
  createdAt: hoursAgo(ageDays * DAY_HOURS),
  listingTitle,
  isVerifiedPurchase: true,
  body,
});

const reviews: Record<string, UserReviews> = {
  'seller-ahmed': {
    summary: { average: 4.8, total: 32, distribution: [0, 0, 1, 4, 27] },
    items: [
      review(
        'r1',
        'Sara M.',
        5,
        14,
        'Desk Lamp',
        'Exactly as described and Ahmed was super easy to deal with. Met at the mall and it took five minutes.',
      ),
      review(
        'r2',
        'Yousef A.',
        5,
        31,
        'Wall Shelves',
        'Great condition, fair price. Replied fast and was on time.',
      ),
      review(
        'r3',
        'Noor S.',
        4,
        62,
        'Oak Dining Table',
        'Good item. Slightly late but let me know in advance.',
      ),
    ],
  },
};

const EMPTY_REVIEWS: UserReviews = {
  summary: { average: 0, total: 0, distribution: [0, 0, 0, 0, 0] },
  items: [],
};

/** Adds the signed-in user's review of a deal to the seller's profile. */
export const addMockReview = (
  sellerId: string,
  {
    rating,
    listingTitle,
    body,
  }: Pick<Review, 'rating' | 'listingTitle' | 'body'>,
) => {
  const me = profiles[MOCK_USER_ID];
  const current = reviews[sellerId] ?? EMPTY_REVIEWS;
  const total = current.summary.total + 1;
  const distribution = [
    ...current.summary.distribution,
  ] as UserReviews['summary']['distribution'];
  distribution[rating - 1] += 1;
  const average =
    (current.summary.average * current.summary.total + rating) / total;
  reviews[sellerId] = {
    summary: { average, total, distribution },
    items: [
      {
        id: `review-${Date.now()}`,
        author: {
          id: me.id,
          name: me.name,
          avatar: me.avatar ?? images.avatarPlaceholder,
        },
        rating,
        createdAt: new Date().toISOString(),
        listingTitle,
        isVerifiedPurchase: true,
        body,
      },
      ...current.items,
    ],
  };
  const seller = profiles[sellerId];
  if (seller) {
    profiles[sellerId] = { ...seller, rating: average, reviewCount: total };
  }
};

const findProfile = (userId: string) => {
  const profile = profiles[userId];
  if (!profile)
    throw new ApiError('This profile is no longer available.', 'client', 404);
  return profile;
};

const listingsOf = (userId: string) =>
  mockListings().filter(listing => listing.seller.id === userId);

/** Profiles carry live counts, as the backend computes them per request. */
const withCounts = (profile: UserProfile): UserProfile => ({
  ...profile,
  listingCount: listingsOf(profile.id).filter(l => l.status === 'active')
    .length,
});

export const profileMockService: ProfileService = {
  getProfile: async userId => {
    await mockDelay();
    return withCounts(findProfile(userId));
  },
  getListings: async (userId, status) => {
    await mockDelay();
    return listingsOf(userId).filter(listing => listing.status === status);
  },
  getReviews: async userId => {
    await mockDelay();
    return reviews[userId] ?? EMPTY_REVIEWS;
  },
  getFavorites: async () => {
    await mockDelay();
    return mockListings().filter(
      listing => listing.isFavorite && listing.status === 'active',
    );
  },
  updateProfile: async update => {
    await mockDelay();
    profiles[MOCK_USER_ID] = { ...findProfile(MOCK_USER_ID), ...update };
    return withCounts(profiles[MOCK_USER_ID]);
  },
  updateAvatar: async file => {
    await mockDelay();
    profiles[MOCK_USER_ID] = {
      ...findProfile(MOCK_USER_ID),
      avatar: { uri: file.uri },
    };
    return withCounts(profiles[MOCK_USER_ID]);
  },
  blockUser: async userId => {
    await mockDelay();
    blockMockUser(userId);
  },
  unblockUser: async userId => {
    await mockDelay();
    unblockMockUser(userId);
  },
  getBlockedUsers: async () => {
    await mockDelay();
    return mockBlockedUsers()
      .map(([userId, at]): BlockedUser => {
        const profile = findProfile(userId);
        return {
          id: userId,
          name: profile.name,
          avatar: profile.avatar ?? images.avatarPlaceholder,
          blockedAt: at,
        };
      })
      .sort((a, b) => b.blockedAt.localeCompare(a.blockedAt));
  },
};
