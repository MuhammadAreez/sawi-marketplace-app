import { Listing } from '../types/listing';
import { SearchCriteria } from '../types/search';
import { matchesFilters, sortListings } from '../utils/searchFilters';
import { browsableMockListings } from './listingMockService';
import { mockDelay } from './mockUtils';
import { SearchService } from './searchApiService';

const PAGE_SIZE = 6;
const MAX_SUGGESTIONS = 6;

const POPULAR_QUERIES = [
  'iPhone 13',
  'iPhone 14 Pro',
  'iPhone Charger',
  'iPad',
  'PS5',
  'Vintage Watches',
  'Home Gym Sets',
  'Toyota Camry',
  'Office Chair',
  'Desk Lamp',
];

const TRENDING = ['PS5', 'Vintage Watches', 'Home Gym Sets'];

const normalise = (value: string) => value.trim().toLowerCase();

const matchesText = (listing: Listing, text: string) => {
  const needle = normalise(text);
  return (
    !needle ||
    listing.title.toLowerCase().includes(needle) ||
    listing.description.toLowerCase().includes(needle)
  );
};

const findMatches = (criteria: SearchCriteria) =>
  sortListings(
    browsableMockListings().filter(
      listing =>
        matchesText(listing, criteria.text) &&
        (!criteria.categoryId || listing.categoryId === criteria.categoryId) &&
        (!criteria.subcategoryId ||
          listing.subcategoryId === criteria.subcategoryId) &&
        matchesFilters(listing, criteria.filters),
    ),
    criteria.filters.sort,
  );

const tally = (ids: (string | null)[]) =>
  ids.reduce<Record<string, number>>((counts, id) => {
    if (id) counts[id] = (counts[id] ?? 0) + 1;
    return counts;
  }, {});

export const searchMockService: SearchService = {
  search: async (criteria, cursor) => {
    await mockDelay();
    const matches = findMatches(criteria);
    const start = cursor ? Number(cursor) : 0;
    const end = start + PAGE_SIZE;
    return {
      items: matches.slice(start, end),
      total: matches.length,
      nextCursor: end < matches.length ? String(end) : null,
    };
  },
  count: async criteria => {
    await mockDelay(250);
    return findMatches(criteria).length;
  },
  suggestions: async text => {
    await mockDelay(200);
    const needle = normalise(text);
    const titles = browsableMockListings().map(listing => listing.title);
    return [...new Set([...POPULAR_QUERIES, ...titles])]
      .filter(query => query.toLowerCase().includes(needle))
      .slice(0, MAX_SUGGESTIONS);
  },
  trending: async () => {
    await mockDelay(200);
    return TRENDING;
  },
  catalogCounts: async () => {
    await mockDelay(300);
    const listings = browsableMockListings();
    return {
      categories: tally(listings.map(listing => listing.categoryId)),
      subcategories: tally(listings.map(listing => listing.subcategoryId)),
    };
  },
};
