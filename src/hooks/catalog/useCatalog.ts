import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import {
  CATEGORIES,
  findCategory,
  subcategoriesOf,
} from '../../content/categories';
import { searchService } from '../../services/searchService';
import { queryKeys } from '../../utils/queryKeys';

function useCatalogCounts() {
  return useQuery({
    queryKey: queryKeys.catalogCounts,
    queryFn: searchService.catalogCounts,
  });
}

/** Every category with its live listing count. */
export function useCategories() {
  const query = useCatalogCounts();
  const categories = useMemo(
    () =>
      CATEGORIES.map(category => ({
        ...category,
        listingCount: query.data
          ? query.data.categories[category.id] ?? 0
          : undefined,
      })),
    [query.data],
  );

  return {
    categories,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}

/**
 * A category's subcategories with their live listing counts. Subcategories
 * without their own photo show the parent category's.
 */
export function useSubcategories(categoryId: string) {
  const query = useCatalogCounts();
  const subcategories = useMemo(
    () =>
      subcategoriesOf(categoryId).map(subcategory => ({
        ...subcategory,
        image: subcategory.image ?? findCategory(categoryId)?.image,
        listingCount: query.data?.subcategories[subcategory.id] ?? 0,
      })),
    [categoryId, query.data],
  );

  return {
    subcategories,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}
