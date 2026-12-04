import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import { queryKeys } from '../../utils/queryKeys';

/** Refetches every list a listing can appear in after it changes. */
export function useRefreshListings() {
  const queryClient = useQueryClient();
  return useCallback(() => {
    queryClient.invalidateQueries({ queryKey: queryKeys.feedAll });
    queryClient.invalidateQueries({ queryKey: queryKeys.searchAll });
    queryClient.invalidateQueries({ queryKey: queryKeys.catalogCounts });
    queryClient.invalidateQueries({ queryKey: queryKeys.profileAll });
  }, [queryClient]);
}
