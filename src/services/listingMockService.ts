import { images } from '../../assets/images';
import { Listing, ListingInput, Seller } from '../types/listing';
import { ApiError } from '../utils/apiError';
import { mockCommentCount } from './commentMockService';
import { ListingService } from './listingApiService';
import { hoursAgo, mockDelay, MOCK_USER_ID } from './mockUtils';

const ahmed: Seller = {
  id: 'seller-ahmed',
  name: 'Ahmed K.',
  avatar: images.avatarAhmed,
  rating: 4.8,
  reviewCount: 32,
};

const me: Seller = {
  id: MOCK_USER_ID,
  name: 'Yousef A.',
  avatar: images.avatarMe,
  rating: 4.9,
  reviewCount: 12,
};

const listings: Listing[] = [
  {
    id: 'listing-clock',
    title: '1984 Vintage Clock',
    price: 42000,
    categoryId: 'home-living',
    subcategoryId: 'decor',
    description:
      'Double-sided station clock, restored movement, keeps perfect time. Original enamel dials with minor patina.',
    condition: 'used',
    photos: [images.listingClock, images.onboardHome, images.listingTelephone],
    areaName: 'Downtown Dubai',
    createdAt: hoursAgo(2),
    isLiked: false,
    isFavorite: false,
    status: 'active',
    likeCount: 128,
    commentCount: 24,
    seller: ahmed,
  },
  {
    id: 'listing-telephone',
    title: '1800s Telephone',
    price: 80000,
    categoryId: 'electronics',
    subcategoryId: 'phones',
    description:
      'Collector piece in working order, original handset and rotary dial. Ready to display or use.',
    condition: 'used',
    photos: [images.listingTelephone, images.listingClock],
    areaName: 'Downtown Dubai',
    createdAt: hoursAgo(2),
    isLiked: false,
    isFavorite: false,
    status: 'active',
    likeCount: 128,
    commentCount: 24,
    seller: me,
  },
  {
    id: 'listing-hatchback',
    title: 'Hyundai i30 N Line 2021',
    price: 68500,
    categoryId: 'cars',
    subcategoryId: 'hatchbacks',
    description:
      'Single owner, full service history available. No accidents. Ready to drive — genuine reason for selling.',
    condition: 'used',
    photos: [images.onboardCars],
    areaName: 'Business Bay',
    createdAt: hoursAgo(5),
    isLiked: false,
    isFavorite: false,
    status: 'active',
    likeCount: 96,
    commentCount: 3,
    seller: ahmed,
  },
  {
    id: 'listing-coat',
    title: 'Red Wool Trench Coat',
    price: 450,
    categoryId: 'fashion',
    subcategoryId: 'women',
    description: 'Size M, worn twice. Dry-cleaned and ready to wear.',
    condition: 'used',
    photos: [images.onboardFashion],
    areaName: 'Dubai Marina',
    createdAt: hoursAgo(26),
    isLiked: false,
    isFavorite: false,
    status: 'active',
    likeCount: 51,
    commentCount: 6,
    seller: ahmed,
  },
  {
    id: 'listing-wall-shelves',
    title: 'Wall Shelves',
    price: 400,
    categoryId: 'home-living',
    subcategoryId: 'furniture',
    description:
      'Set of three floating oak shelves with hidden brackets. Fixings included.',
    condition: 'used',
    photos: [images.listingWallShelves],
    areaName: 'Jumeirah',
    createdAt: hoursAgo(8),
    isLiked: false,
    isFavorite: false,
    status: 'active',
    likeCount: 34,
    commentCount: 0,
    seller: ahmed,
  },
  {
    id: 'listing-desk-plants',
    title: 'Desk Plants',
    price: 390,
    categoryId: 'home-living',
    subcategoryId: 'plants',
    description: 'Two potted succulents in turned wooden planters.',
    condition: 'new',
    photos: [images.listingDeskPlants],
    areaName: 'Al Barsha',
    createdAt: hoursAgo(12),
    isLiked: false,
    isFavorite: false,
    status: 'active',
    likeCount: 22,
    commentCount: 0,
    seller: ahmed,
  },
  {
    id: 'listing-pocket-watch',
    title: 'Vintage Pocket Watch',
    price: 320,
    categoryId: 'fashion',
    subcategoryId: 'watches',
    description:
      'Mechanical skeleton pocket watch with chain, recently serviced.',
    condition: 'used',
    photos: [images.listingPocketWatch],
    areaName: 'Deira',
    createdAt: hoursAgo(30),
    isLiked: false,
    isFavorite: false,
    status: 'active',
    likeCount: 61,
    commentCount: 0,
    seller: ahmed,
  },
  {
    id: 'listing-desk-lamp',
    title: 'Desk Lamp',
    price: 100,
    categoryId: 'home-living',
    subcategoryId: 'lighting',
    description: 'Orange dome desk lamp, warm white bulb included.',
    condition: 'used',
    photos: [images.listingDeskLamp],
    areaName: 'Business Bay',
    createdAt: hoursAgo(48),
    isLiked: false,
    isFavorite: false,
    status: 'active',
    likeCount: 18,
    commentCount: 0,
    seller: me,
  },
  {
    id: 'listing-camry',
    title: 'Toyota Camry SE 2019',
    price: 42000,
    categoryId: 'cars',
    subcategoryId: 'sedans',
    description:
      'Well-maintained Camry, single owner, full service history available. No accidents. Ready to drive — genuine reason for selling.',
    condition: 'used',
    photos: [images.listingCamry, images.onboardCars],
    areaName: 'Downtown Dubai',
    createdAt: hoursAgo(72),
    isLiked: false,
    isFavorite: false,
    status: 'removed',
    removalReason: 'Scam and Fraud',
    likeCount: 12,
    commentCount: 0,
    seller: me,
  },
  {
    id: 'listing-armchair',
    title: 'Rattan Armchair',
    price: 650,
    categoryId: 'home-living',
    subcategoryId: 'furniture',
    description: 'Hand-woven rattan armchair with linen cushion.',
    condition: 'used',
    photos: [images.onboardHome],
    areaName: 'Downtown Dubai',
    createdAt: hoursAgo(240),
    isLiked: false,
    isFavorite: false,
    status: 'sold',
    likeCount: 40,
    commentCount: 0,
    seller: me,
  },
];

const likedIds = new Set<string>();
const favoriteIds = new Set<string>();
const deletedIds = new Set<string>();
const soldIds = new Set<string>(['listing-pocket-watch']);
/** Listing id → buyer picked when it was marked sold (null: sold outside SAWI). */
const soldTo = new Map<string, string | null>([
  ['listing-pocket-watch', MOCK_USER_ID],
]);
/** Listing id → buyer who said they didn't buy it. */
const disputedBy = new Map<string, string>();
/** User id → when the signed-in user blocked them. */
const blockedAt = new Map<string, string>([['user-noor', hoursAgo(14 * 24)]]);

export const blockMockUser = (userId: string) =>
  blockedAt.set(userId, new Date().toISOString());
export const unblockMockUser = (userId: string) => blockedAt.delete(userId);
export const isMockUserBlocked = (userId: string) => blockedAt.has(userId);
export const mockBlockedUsers = () => [...blockedAt.entries()];

export const mockBuyerOf = (listingId: string) => soldTo.get(listingId);
export const mockDisputedBy = (listingId: string) => disputedBy.get(listingId);

/** The buyer says the sale didn't happen, so the listing goes back on sale. */
export const disputeMockSale = (listingId: string, buyerId: string) => {
  soldIds.delete(listingId);
  soldTo.delete(listingId);
  disputedBy.set(listingId, buyerId);
};

/** Every listing that still exists, with the signed-in user's state applied. */
export const mockListings = (): Listing[] =>
  listings
    .filter(listing => !deletedIds.has(listing.id))
    .map(listing => {
      const isLiked = likedIds.has(listing.id);
      return {
        ...listing,
        status: soldIds.has(listing.id) ? 'sold' : listing.status,
        isLiked,
        isFavorite: favoriteIds.has(listing.id),
        likeCount: listing.likeCount + (isLiked ? 1 : 0),
        commentCount: mockCommentCount(listing.id),
      };
    });

/** What browsing shows: active listings from sellers the user has not blocked. */
export const browsableMockListings = () =>
  mockListings().filter(
    listing => listing.status === 'active' && !blockedAt.has(listing.seller.id),
  );

const applyInput = (listing: Listing, input: ListingInput): Listing => ({
  ...listing,
  categoryId: input.categoryId,
  subcategoryId: input.subcategoryId,
  title: input.title,
  price: input.price,
  condition: input.condition,
  areaName: input.areaName,
  description: input.description,
  photos: input.photos.map(photo => photo.source),
  video: input.video ?? undefined,
  car: input.car ?? undefined,
});

const notAvailable = () =>
  new ApiError('This listing is no longer available.', 'client', 404);

const findMockListing = (listingId: string) => {
  const listing = mockListings().find(item => item.id === listingId);
  if (!listing) throw notAvailable();
  return listing;
};

export const listingMockService: ListingService = {
  getFeed: async ({ categoryId }) => {
    await mockDelay();
    const items = browsableMockListings().filter(
      listing => !categoryId || listing.categoryId === categoryId,
    );
    return { items, nextCursor: null };
  },
  getListing: async listingId => {
    await mockDelay();
    return findMockListing(listingId);
  },
  create: async input => {
    await mockDelay(900);
    const listing = applyInput(
      {
        id: `listing-${Date.now()}`,
        title: '',
        price: 0,
        categoryId: '',
        subcategoryId: null,
        description: '',
        condition: 'used',
        photos: [],
        areaName: '',
        createdAt: new Date().toISOString(),
        likeCount: 0,
        isLiked: false,
        isFavorite: false,
        status: 'active',
        commentCount: 0,
        seller: me,
      },
      input,
    );
    listings.unshift(listing);
    return listing;
  },
  update: async (listingId, input) => {
    await mockDelay(900);
    const index = listings.findIndex(listing => listing.id === listingId);
    if (index === -1 || deletedIds.has(listingId)) throw notAvailable();
    listings[index] = applyInput(listings[index], input);
    return findMockListing(listingId);
  },
  setLiked: async (listingId, liked) => {
    await mockDelay();
    if (liked) likedIds.add(listingId);
    else likedIds.delete(listingId);
  },
  setFavorite: async (listingId, favorite) => {
    await mockDelay();
    if (favorite) favoriteIds.add(listingId);
    else favoriteIds.delete(listingId);
  },
  report: async () => {
    await mockDelay();
  },
  markSold: async (listingId, buyerId) => {
    await mockDelay();
    soldIds.add(listingId);
    soldTo.set(listingId, buyerId);
    disputedBy.delete(listingId);
  },
  remove: async listingId => {
    await mockDelay();
    deletedIds.add(listingId);
  },
};
