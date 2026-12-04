import { CatalogCounts, SearchCriteria, SearchPage } from '../types/search';
import axiosInstance from '../utils/axiosInstance';

export type SearchService = {
  search: (
    criteria: SearchCriteria,
    cursor: string | null,
  ) => Promise<SearchPage>;
  count: (criteria: SearchCriteria) => Promise<number>;
  suggestions: (text: string) => Promise<string[]>;
  trending: () => Promise<string[]>;
  catalogCounts: () => Promise<CatalogCounts>;
};

const toParams = ({
  text,
  categoryId,
  subcategoryId,
  filters,
}: SearchCriteria) => ({
  q: text || undefined,
  categoryId: categoryId ?? undefined,
  subcategoryId: subcategoryId ?? undefined,
  minPrice: filters.minPrice ?? undefined,
  maxPrice: filters.maxPrice ?? undefined,
  condition: filters.condition ?? undefined,
  sort: filters.sort,
});

export const searchApiService: SearchService = {
  search: async (criteria, cursor) =>
    (
      await axiosInstance.get<SearchPage>('/search', {
        params: { ...toParams(criteria), cursor },
      })
    ).data,
  count: async criteria =>
    (
      await axiosInstance.get<{ total: number }>('/search/count', {
        params: toParams(criteria),
      })
    ).data.total,
  suggestions: async text =>
    (
      await axiosInstance.get<string[]>('/search/suggestions', {
        params: { q: text },
      })
    ).data,
  trending: async () =>
    (await axiosInstance.get<string[]>('/search/trending')).data,
  catalogCounts: async () =>
    (await axiosInstance.get<CatalogCounts>('/catalog/counts')).data,
};
