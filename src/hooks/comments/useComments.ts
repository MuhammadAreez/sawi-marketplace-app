import { useQuery } from '@tanstack/react-query';
import { commentService } from '../../services/commentService';
import { queryKeys } from '../../utils/queryKeys';

export function useComments(listingId: string) {
  const query = useQuery({
    queryKey: queryKeys.comments(listingId),
    queryFn: () => commentService.getThreads(listingId),
  });

  return {
    threads: query.data ?? [],
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}
