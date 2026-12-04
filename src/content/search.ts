import { SearchFilters, SortOption } from '../types/search';

export const DEFAULT_FILTERS: SearchFilters = {
  minPrice: null,
  maxPrice: null,
  condition: null,
  sort: 'newest',
};

export const SORT_OPTIONS: { id: SortOption; label: string }[] = [
  { id: 'newest', label: 'Newest First' },
  { id: 'nearest', label: 'Nearest to Me' },
  { id: 'priceAsc', label: 'Price: Low to High' },
  { id: 'priceDesc', label: 'Price: High to Low' },
];

export const MAX_RECENT_SEARCHES = 8;
