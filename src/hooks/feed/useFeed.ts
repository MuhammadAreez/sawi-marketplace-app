import { useInfiniteQuery } from '@tanstack/react-query';
import { listingService } from '../../services/listingService';
import { useLocationStore } from '../../store/locationStore';
import { queryKeys } from '../../utils/queryKeys';

export function useFeed(categoryId: string | null) {
  const areaId = useLocationStore(s => s.areaId);

  const query = useInfiniteQuery({
    queryKey: queryKeys.feed(categoryId, areaId),
    queryFn: ({ pageParam }) =>
      listingService.getFeed({ categoryId, areaId, cursor: pageParam }),
    initialPageParam: null as string | null,
    getNextPageParam: lastPage => lastPage.nextCursor,
  });

  return {
    listings: query.data?.pages.flatMap(page => page.items) ?? [],
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
    loadMore: () => {
      if (query.hasNextPage && !query.isFetchingNextPage) query.fetchNextPage();
    },
  };
}
