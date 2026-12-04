import { ListingCondition, Listing } from './listing';

export type SortOption = 'newest' | 'nearest' | 'priceAsc' | 'priceDesc';

export type SearchFilters = {
  minPrice: number | null;
  maxPrice: number | null;
  condition: ListingCondition | null;
  sort: SortOption;
};

/** What to search for; every field narrows the results. */
export type SearchCriteria = {
  text: string;
  categoryId: string | null;
  subcategoryId: string | null;
  filters: SearchFilters;
};

export type SearchPage = {
  items: Listing[];
  total: number;
  nextCursor: string | null;
};

export type CatalogCounts = {
  categories: Record<string, number>;
  subcategories: Record<string, number>;
};
