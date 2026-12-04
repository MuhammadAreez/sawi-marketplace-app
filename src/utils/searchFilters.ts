import { CONDITION_LABEL } from '../content/listing';
import { DEFAULT_FILTERS, SORT_OPTIONS } from '../content/search';
import { Listing } from '../types/listing';
import { SearchFilters } from '../types/search';

export type FilterKey = 'price' | 'condition' | 'sort';

export type FilterChip = { key: FilterKey; label: string };

const priceLabel = ({ minPrice, maxPrice }: SearchFilters) => {
  if (minPrice !== null && maxPrice !== null) {
    return `Price: ${minPrice}–${maxPrice}`;
  }
  if (minPrice !== null) return `Price: ${minPrice}+`;
  return `Price: up to ${maxPrice}`;
};

/** One removable chip per filter that differs from the defaults. */
export const filterChips = (filters: SearchFilters): FilterChip[] => {
  const chips: FilterChip[] = [];
  if (filters.minPrice !== null || filters.maxPrice !== null) {
    chips.push({ key: 'price', label: priceLabel(filters) });
  }
  if (filters.condition) {
    chips.push({ key: 'condition', label: CONDITION_LABEL[filters.condition] });
  }
  if (filters.sort !== DEFAULT_FILTERS.sort) {
    const option = SORT_OPTIONS.find(o => o.id === filters.sort);
    if (option) chips.push({ key: 'sort', label: option.label });
  }
  return chips;
};

export const withoutFilter = (
  filters: SearchFilters,
  key: FilterKey,
): SearchFilters => {
  switch (key) {
    case 'price':
      return { ...filters, minPrice: null, maxPrice: null };
    case 'condition':
      return { ...filters, condition: null };
    case 'sort':
      return { ...filters, sort: DEFAULT_FILTERS.sort };
  }
};

export const isPriceRangeValid = ({ minPrice, maxPrice }: SearchFilters) =>
  minPrice === null || maxPrice === null || minPrice <= maxPrice;

/** "1,500" or "1500" -> 1500; empty or invalid -> null. */
export const parsePrice = (value: string): number | null => {
  const digits = value.replace(/[^\d]/g, '');
  return digits ? Number(digits) : null;
};

export const matchesFilters = (listing: Listing, filters: SearchFilters) =>
  (filters.minPrice === null || listing.price >= filters.minPrice) &&
  (filters.maxPrice === null || listing.price <= filters.maxPrice) &&
  (filters.condition === null || listing.condition === filters.condition);

const byNewest = (a: Listing, b: Listing) =>
  Date.parse(b.createdAt) - Date.parse(a.createdAt);

/**
 * Client-side ordering for mock data. "Nearest" needs the listing's
 * coordinates, which the backend owns, so it falls back to newest here.
 */
export const sortListings = (
  listings: Listing[],
  sort: SearchFilters['sort'],
) => {
  const sorted = [...listings];
  switch (sort) {
    case 'priceAsc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'priceDesc':
      return sorted.sort((a, b) => b.price - a.price);
    default:
      return sorted.sort(byNewest);
  }
};
