import { useQuery } from '@tanstack/react-query';
import { listingService } from '../../services/listingService';
import { queryKeys } from '../../utils/queryKeys';

export function useListing(listingId: string) {
  const query = useQuery({
    queryKey: queryKeys.listing(listingId),
    queryFn: () => listingService.getListing(listingId),
  });
  return {
    listing: query.data,
    isLoading: query.isPending,
    isError: query.isError,
    retry: query.refetch,
  };
}
