import { useInfiniteQuery } from '@tanstack/react-query';
import { searchService } from '../../services/searchService';
import { SearchCriteria } from '../../types/search';
import { queryKeys } from '../../utils/queryKeys';

/** Paged results; pass `enabled: false` until there is something to search. */
export function useSearchResults(criteria: SearchCriteria, enabled = true) {
  const query = useInfiniteQuery({
    queryKey: queryKeys.search(criteria),
    queryFn: ({ pageParam }) => searchService.search(criteria, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: lastPage => lastPage.nextCursor,
    enabled,
  });

  return {
    listings: query.data?.pages.flatMap(page => page.items) ?? [],
    total: query.data?.pages[0]?.total ?? 0,
    isLoading: query.isPending && enabled,
    isError: query.isError,
    isFetchingMore: query.isFetchingNextPage,
    retry: query.refetch,
    loadMore: () => {
      if (query.hasNextPage && !query.isFetchingNextPage) query.fetchNextPage();
    },
  };
}
