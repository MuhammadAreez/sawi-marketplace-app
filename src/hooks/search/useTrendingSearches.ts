import { useQuery } from '@tanstack/react-query';
import { searchService } from '../../services/searchService';
import { queryKeys } from '../../utils/queryKeys';

const STALE_MS = 10 * 60 * 1000;

export function useTrendingSearches() {
  const query = useQuery({
    queryKey: queryKeys.trending,
    queryFn: searchService.trending,
    staleTime: STALE_MS,
  });
  return query.data ?? [];
}
